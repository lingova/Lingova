# Lingova - Online Language School Platform

A professional, scalable web platform for an online language school built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with full responsiveness across all devices
- **Multi-language Support**: English, French, and Arabic with RTL support
- **Modern UI/UX**: Clean, institutional design with professional aesthetics
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Accessible**: WCAG compliant color contrast and keyboard navigation

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Inter (Latin), Cairo (Arabic)

## Pages

1. **Homepage** - Full landing page with hero, trust section, courses preview, pricing, and CTAs
2. **Courses** - Filterable course catalog with language and level filters
3. **Live Classes** - Teacher profiles and class scheduling interface
4. **About** - Institutional page with mission, vision, and values
5. **Dashboard** - User dashboard with progress tracking and course management
6. **Login/Signup** - Authentication pages

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd Lingova
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── courses/           # Courses page
│   ├── live-classes/      # Live classes page
│   ├── about/             # About page
│   ├── dashboard/         # User dashboard
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Modal.tsx
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── home/              # Homepage sections
│       ├── HeroSection.tsx
│       ├── TrustSection.tsx
│       ├── AboutSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── CoursesSection.tsx
│       ├── LiveClassesSection.tsx
│       ├── WhyLingovaSection.tsx
│       ├── PricingSection.tsx
│       └── CTASection.tsx
└── context/
    └── LanguageContext.tsx # Internationalization context
```

## Design System

### Colors

- **Primary Blue**: `#0F2A44` - Trust, education, professionalism
- **Accent Blue**: `#2F80ED` - CTAs, links, highlights
- **Light Gray**: `#F5F7FA` - Background sections
- **Dark Gray**: `#2B2B2B` - Body text
- **White**: `#FFFFFF` - Cards, backgrounds

### Typography

- **Headings**: Inter, Semi-bold
- **Body**: Inter, Regular
- **Arabic**: Cairo

### Components

All components follow these design principles:
- Rounded soft corners (12px - 16px)
- Soft shadows
- Generous white space
- Clean, minimal aesthetic

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is proprietary software for Lingova Online Language School.
