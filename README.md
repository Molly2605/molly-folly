# Molly Folly - PORTFOLIO

A high-end, minimalist Website built with Next.js, TypeScript, Tailwind CSS, and CSS Modules.

## Features

- **Multi-page website** with clean navigation
- **Fixed navbar** with dropdown menu for services
- **Responsive design** for desktop, tablet, and mobile
- **Smooth animations** and transitions
- **Editorial aesthetic** with neutral color palette
- **Strong typography** hierarchy (serif + sans-serif)

## Pages

- **Home** - Hero section, service previews, portfolio grid, and CTA
- **About Me** - Personal storytelling with portrait and values
- **UX/UI** - Complete service page with process and benefits
- **Fullstack Developer** - Fullstack development services and expertise
- **Portfolio** - Grid-based portfolio with filter functionality
- **Contact** - Elegant contact form

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **CSS Modules** - Scoped styling
- **Next.js Image** - Optimized image handling

## Project Structure

```
├── app/
│   ├── about/          # About Me page
│   ├── ux-ui/          # UX/UI service page
│   ├── developer/      # Fullstack Developer page
│   ├── portfolio/      # Portfolio page
│   ├── contact/        # Contact page
│   ├── layout.tsx      # Root layout with Navbar and Footer
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Navbar.module.css
│   ├── Footer.tsx      # Footer component
│   └── Footer.module.css
└── package.json
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette. The current palette includes:
- Neutral grays
- Beige tones
- Black and white

### Typography

Fonts are configured in `app/layout.tsx`:
- **Serif**: Playfair Display (for headings)
- **Sans-serif**: Inter (for body text)

### Images

Replace placeholder images with your own. Update image URLs in:
- `app/page.tsx` (Home page)
- `app/about/page.tsx` (About page)
- `app/ux-ui/page.tsx` (UX/UI page)
- `app/developer/page.tsx` (Fullstack Developer page)
- `app/portfolio/page.tsx` (Portfolio page)

## License

This project is private and proprietary.
