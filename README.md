# Suvidha Services & Engineers

A modern construction and engineering company website built with Next.js, featuring services, projects, gallery, testimonials, and contact forms.

## Features

- **Responsive Design**: Mobile-first approach with modern UI
- **Service Pages**: Construction, Civil Work, Interior Design, Electrical Solutions
- **Project Gallery**: Showcase of completed projects with lightbox
- **Property Listings**: Ready-to-move houses with filtering
- **Contact Forms**: Quote requests, career applications, and contact inquiries
- **Testimonials**: Client reviews and feedback

## Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Styling**: CSS with custom design system
- **Deployment**: Vercel (recommended)

## Installation

```bash
# Install dependencies
npm install
```

## Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables (if needed)
4. Deploy

### Manual Deployment

```bash
# Build the project
npm run build

# The .next folder contains the production build
# Deploy this folder to your hosting provider
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Optional variables for form submissions:
- `RESEND_API_KEY` - For email notifications (Resend)
- `SENDGRID_API_KEY` - For email notifications (SendGrid)
- `NEXT_PUBLIC_SITE_URL` - Your production domain

## Form Submissions

Currently, form submissions (contact, quote, careers) return success responses. To enable email notifications:

1. Sign up for [Resend](https://resend.com) or [SendGrid](https://sendgrid.com)
2. Add your API key to environment variables
3. Update `lib/submissions.js` to integrate email service

## Project Structure

```
app/
├── api/           # API routes for form submissions
├── globals.css    # Global styles
├── layout.js      # Root layout
└── page.js        # Homepage
components/        # Reusable components
lib/              # Utility functions
data/             # Static data (ignored in git)
```

## License

Private
