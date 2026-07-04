# ResumePro - Resume Builder

A full-stack resume builder website where users can create professional resumes for just Rs20.

## Features

- Google & GitHub OAuth login
- 5+ professional resume templates (Modern, Classic, Minimal, Creative, Tech)
- Live preview while editing
- PDF download
- UPI QR Code payment (zero setup cost)
- Auto-save resume data to MongoDB
- Admin panel for payment verification

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- NextAuth.js (OAuth)
- MongoDB + Mongoose
- jsPDF + html2canvas (PDF export)

## Quick Start

1. Clone the repo and install dependencies:
```bash
cd resume-builder
npm install
```

2. Copy `.env.local.example` to `.env.local` and fill in your credentials:
```bash
cp .env.local.example .env.local
```

3. Set up MongoDB (free at mongodb.com) and add the connection string.

4. Set up Google/GitHub OAuth (free) and add the client IDs.

5. Add your UPI ID for payments:
```
UPI_ID=yourname@upi
PAYMENT_MODE=upi
```

6. Run locally:
```bash
npm run dev
```

7. Deploy to Vercel:
```bash
npm i -g vercel
vercel
```

## Payment Flow (UPI - Zero Cost)

1. User clicks "Pay Rs20"
2. UPI QR code + UPI ID displayed
3. User pays via any UPI app
4. User submits Transaction ID
5. Admin verifies in UPI app
6. User gets lifetime access

## Admin Verification

Visit `/api/payment/upi-verify` with admin email to see pending payments and approve/reject them.

## License

MIT
