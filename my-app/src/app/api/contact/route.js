// src/app/api/contact/route.js
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const MAX_LENGTHS = { name: 100, email: 254, message: 5000 };

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_IPS = 10000;

// Kept in memory, so each server instance counts separately and a restart
// resets the counts. This slows down casual spam; it is not a hard limit.
const recentRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = recentRequests.get(ip);

  if (entry && now < entry.resetAt) {
    entry.count += 1;
    return entry.count > RATE_LIMIT;
  }

  // Re-insert so the map stays ordered from oldest to newest window.
  recentRequests.delete(ip);
  if (recentRequests.size >= MAX_TRACKED_IPS) {
    recentRequests.delete(recentRequests.keys().next().value);
  }
  recentRequests.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
  return false;
}

function getClientIp(request) {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validate(body) {
  for (const [field, maxLength] of Object.entries(MAX_LENGTHS)) {
    const value = body?.[field];
    if (typeof value !== "string" || !value.trim()) {
      return `Please enter your ${field}`;
    }
    if (value.length > maxLength) {
      return `Your ${field} must be ${maxLength} characters or fewer`;
    }
  }
  return null;
}

export async function POST(request) {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }
  const { name, email, message } = body;

  // configure transporter using SMTP creds stored in .env.local
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: +process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.MY_CONTACT_EMAIL,      // your email
      subject: `New message from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}

        ${message}
      `,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
