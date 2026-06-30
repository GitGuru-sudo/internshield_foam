# InternShield Report Form 🛡️

A multi-step interactive form to collect internship scam data. Built to build a dataset that helps prevent students from falling for fake internship scams.

## Tech Stack

- **Frontend:** Next.js 14 + Tailwind CSS + Framer Motion
- **Backend:** Next.js API Routes (BFF pattern)
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Email:** Gmail SMTP (Nodemailer)

## Features

- Typeform-style one-question-at-a-time flow with smooth slide transitions
- Animated progress bar showing completion %
- 7-step form capturing: email, message, platform, group links, payment requests, company name, promises
- Real-time validation on email and message fields
- Conditional inputs for "Other" platform and custom promises
- Confetti animation on successful submission
- Mobile responsive dark theme (black + red accent)

## How It Works

1. User sees recent scam message examples
2. Clicks "Help" → popup explains it takes 2 minutes
3. Fills out the 7-step form
4. Data is saved to MongoDB with status: `pending`
5. Thank-you email sent via Gmail SMTP
6. Confetti + thank-you screen shown

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in your env vars
npm run dev
```

### Required Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `GMAIL_USER` | Gmail address for sending emails |
| `GMAIL_APP_PASSWORD` | Gmail app password (16 chars, no spaces) |

## API

**POST /api/submit** — Save a scam report

Body: `{ email, message, platform, has_whatsapp_link, has_payment_ask, company_name, promises }`

Returns: `{ success: true, submissionId }`
