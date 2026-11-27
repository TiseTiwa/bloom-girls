# Bloom Girls 🌹

A faith-based community platform for girls — built with the MERN stack.

## Overview

Bloom Girls is a welcoming community where girls grow spiritually, emotionally, socially and intellectually through faith, friendship, honest conversations, learning and meaningful relationships.

This website features a premium emotional design system with dusty rose, mauve, and lavender tones, editorial typography (Cormorant Garamond + Poppins), and subtle animations.

## Tech Stack

- **Frontend:** React 18 + Vite, Tailwind CSS, Framer Motion, React Router v6
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Authentication:** JWT-based admin auth
- **Email:** Nodemailer with branded HTML templates
- **File Uploads:** Multer + Sharp for image processing

## Features

### Public Website
- Home page with editorial hero, brand introduction, community seasons, four pillars
- About page with mission, vision, and values
- Community overview page
- Welcome Letter page
- Activities listing with category filters
- Journal (blog) with articles, categories, pagination
- Membership application form (multi-step)
- Contact form
- Community Guidelines and Privacy Policy pages

### Admin Dashboard
- Overview with stats (applications, contacts, articles, activities)
- Membership application management (review, approve, reject, request info)
- Journal article management (CRUD, publish/draft)
- Activities management (CRUD, categories, formats)
- Contact submissions inbox with status tracking
- Full website settings CMS (hero, brand, welcome letter, social, guidelines, privacy, SEO)

### Security
- WhatsApp community link stored as environment variable only
- Joining instructions sent exclusively via email to approved members
- JWT auth on all admin routes
- Rate limiting, CORS, Helmet, mongo-sanitize, HPP
- Input validation on both client and server

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Setup

1. Clone the repository
2. Copy the environment file:
   ```bash
   cp .env.example .env
   ```
3. Fill in your `.env` values (MongoDB URI, JWT secret, SMTP credentials, etc.)

4. Install dependencies:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   cd ..
   ```

5. Seed the database (creates admin account and default settings):
   ```bash
   cd server && node utils/seed.js
   ```

6. Start development:
   ```bash
   npm run dev
   ```
   This runs both server (port 5000) and client (port 5173) concurrently.

### Default Admin Credentials
Set in `.env`:
- Email: `ADMIN_EMAIL` (default: admin@bloomgirls.com)
- Password: `ADMIN_PASSWORD` (default: changeme123)

**Change these immediately in production.**

## Project Structure

```
bloom-girls/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Shared components (Navbar, Footer, FadeIn, PageLayout)
│   │   ├── context/         # Auth context
│   │   ├── pages/           # All page components
│   │   │   ├── Home/
│   │   │   ├── About/
│   │   │   ├── Community/
│   │   │   ├── WelcomeLetter/
│   │   │   ├── Activities/
│   │   │   ├── Journal/
│   │   │   ├── Article/
│   │   │   ├── Membership/
│   │   │   ├── Contact/
│   │   │   ├── Privacy/
│   │   │   ├── Guidelines/
│   │   │   └── Admin/       # All admin dashboard pages
│   │   ├── services/        # API client
│   │   └── styles/          # Global CSS
│   └── vite.config.js
├── server/                  # Express backend
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── middleware/           # Auth, error handling
│   ├── services/            # Email service
│   ├── config/              # DB connection
│   └── utils/               # Seed script
└── package.json             # Root with concurrently
```

## Environment Variables

See `.env.example` for all required variables. Key ones:

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for JWT signing |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Email server config |
| `WHATSAPP_COMMUNITY_LINK` | Private WhatsApp invite (never publicly exposed) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Initial admin credentials |

## Design System

- **Colors:** Dusty Rose (#C4A4A5), Mauve (#B88A8D), Lavender (#C8B8D4), Cream (#FDF6F0), Plum (#4A2040)
- **Fonts:** Cormorant Garamond (headings), Poppins (body)
- **Animations:** Fade-in on scroll, subtle float, reduced-motion support

## Production Deployment

Build the client:
```bash
cd client && npm run build
```

The server serves the built client from `client/dist` in production mode. Set `NODE_ENV=production` and configure your reverse proxy accordingly.
