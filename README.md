This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# Camp Nou Tickets System 🎫

A complete ticket booking system for FC Barcelona's Camp Nou stadium built with **Next.js 16**, **PostgreSQL**, **Prisma**, and **Stripe**.

🌐 **Live Demo**: [https://camp-nou-tickets-system.vercel.app/](https://camp-nou-tickets-system.vercel.app/)

## Overview

**Camp Nou Tickets** is a full-stack web application that enables:

- **Admin Users**: Create, read, update, and delete matches with stadium section management
- **Regular Users**: Browse matches, select seats from an interactive 2D stadium map, and purchase tickets via Stripe checkout
- **Stadium Management**: Fixed 105,000 capacity distributed across 4 tribunes (South, North, West, East) with both regular and VIP sections
- **Order Management**: Complete order history and payment tracking

### Key Features
- 🔐 Role-based authentication (Admin & User) with NextAuth
- 📊 Full CRUD operations for matches with cascading deletes
- 🎪 Interactive 2D stadium visualization with seat selection
- 💳 Stripe payment integration for secure transactions
- 🌙 Dark/Light theme support with Tailwind CSS
- 📱 Responsive design for all devices
- 🗄️ PostgreSQL database with Prisma ORM
- ✅ Type-safe TypeScript throughout

## Screenshots

The `/screenshots` folder contains a comprehensive visual documentation of the application's features and UI. If the application encounters any issues or doesn't display correctly, you can reference these screenshots to understand how the application should look and function:

- **12 screenshots** documenting the entire user journey
- Login and registration flows
- Admin match management interface
- User ticket purchasing process
- Payment checkout and order history
- Stadium visualization and seat selection
- Light and dark theme examples

Browse the `screenshots/` folder to see the application in action! 📸

## Technology Stack

- **Framework**: Next.js 16 with Turbopack
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Styling**: Tailwind CSS
- **Validation**: Zod

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
