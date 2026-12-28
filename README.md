# Cavalier and Textur Hair Design

Website for a barbershop and hair salon in downtown Winnipeg.

**Live:** [cavalier-and-textur-hair-design-web.vercel.app](https://cavalier-and-textur-hair-design-web.vercel.app)

![The Cavalier and Textur homepage](screenshot.jpg)

## Features

- Services, gallery, reviews, location and booking on one page
- Booking section designed to hand visitors over to Square Appointments
- A live "Open now" label based on the shop's hours
- Business details kept in one file, so the footer, map section and search data always match
- Structured data, sitemap and robots file for local search
- Scroll and reveal animations

The booking link, reviews and some contact details are placeholders until the shop provides its own.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion and shadcn/ui.

## Run it locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). Address, hours and links are in `lib/business.ts`.
