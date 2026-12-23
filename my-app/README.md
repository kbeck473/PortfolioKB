# kylebeck.dev

My portfolio site: <https://www.kylebeck.dev>

## Stack

- Next.js and React
- Tailwind CSS and Radix UI
- Framer Motion for animations
- Nodemailer for the contact form
- Hosted on Vercel, which deploys every push to `main`

## Run it locally

```bash
cd my-app
npm ci
npm run dev
```

Then open <http://localhost:3000>.

The contact form needs these variables in `my-app/.env.local`:
`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` and `MY_CONTACT_EMAIL`.

## Where things are

- `src/app/components/projects/Project.Data.js`: projects
- `src/app/components/experience/experience.data.js`: work history
- `src/app/components/Education/education.data.js`: education and certifications
- `src/app/components/about.data.js`: bio and skills
