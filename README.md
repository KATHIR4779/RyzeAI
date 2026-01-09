# Ryze AI Website Redesign

A modern, professional redesign of the Ryze AI website featuring improved UX/UI, responsive design, and component-based architecture.

## 🚀 Features

- **Modern Design**: Clean, professional aesthetic with improved visual hierarchy
- **Fully Responsive**: Mobile-first design that works across all devices
- **Component-Based**: Modular, reusable React components
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Performance Optimized**: Fast loading times and smooth interactions
- **Type-Safe**: Built with TypeScript for better code quality

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with CSS variables

## 📦 Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

## 🏃 Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   ├── Hero.tsx        # Hero section
│   ├── FeatureCard.tsx # Feature card component
│   ├── Button.tsx      # Button component
│   ├── TestimonialCarousel.tsx
│   └── PricingTable.tsx
├── pages/              # Page components
│   ├── HomePage.tsx    # Homepage
│   ├── FeaturesPage.tsx # Features page
│   └── ContactPage.tsx # Contact page
├── App.tsx             # Main app component with routing
├── main.tsx            # Entry point
├── index.css           # Global styles and design system
└── App.css             # App-specific styles
```

## 🎨 Design System

### Colors

- **Primary**: #1A73E8 (Blue)
- **Secondary**: #34A853 (Green)
- **Accent**: #FBBC05 (Yellow)
- **Neutral**: Gray scale from #F8F9FA to #202124

### Typography

- **Font Family**: Inter, sans-serif
- **Base Size**: 16px
- **Scale**: Responsive typography scale from 12px to 60px

### Spacing

- Base unit: 4px
- Consistent spacing scale from 4px to 96px

## 📱 Pages

1. **Homepage** (`/`) - Main landing page with hero, features, testimonials, pricing
2. **Features Page** (`/features`) - Detailed feature breakdown with filtering
3. **Contact Page** (`/contact`) - Contact form and company information

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## 📄 License

This project is part of a redesign effort for Ryze AI.

