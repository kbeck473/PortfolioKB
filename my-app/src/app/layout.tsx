// app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@radix-ui/themes/styles.css";

import ThemeProviders from "./components/ThemeProviders.jsx";
import { Theme } from "@radix-ui/themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kylebeck.dev"),
  title: "Kyle Beck | Cloud & DevOps",
  description:
    "Portfolio of Kyle Beck, a San Diego software engineering graduate and AWS Certified Cloud Practitioner focused on cloud and DevOps.",
  openGraph: { type: "website", url: "/", siteName: "Kyle Beck" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`
          ${geistSans.variable} ${geistMono.variable}
          h-full antialiased
        `}
      >
        <ThemeProviders>
          <Theme
            appearance="light"      // initial Radix appearance
            accentColor="blue"
            grayColor="gray"
            radius="large"
          >
            {children}
          </Theme>
        </ThemeProviders>
      </body>
    </html>
  );
}
