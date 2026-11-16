# RocketScreens — Digital Signage SaaS Platform

RocketScreens is an enterprise-grade digital signage SaaS platform built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS. It enables businesses to connect their business tools, design and orchestrate content channels, and stream dashboards, metrics, feeds, and presentations to physical, desktop, and web players.

---

## 🚀 Key Technologies & Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router architecture)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict typing, comprehensive interfaces)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with modular CSS component layers and CSS custom properties (Design Tokens)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG brand marks
- **Bundler**: Webpack & Turbopack support

---

## 🌐 Routes & Page Architecture

| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | **Landing Page** | Platform overview, stats, getting started, benefits, players, testimonials, pricing preview, and FAQs |
| `/product` | **Product Overview** | Deep dive into capabilities, channels creation, app connectivity, 2x2 player grid, and value benefits |
| `/solutions` | **Business Solutions** | Team-specific clear view, spaces showcase, goals/challenges, and business-focused signage workflows |
| `/pricing` | **Pricing Plans** | Tiered plans (Standard, Professional, Enterprise), business app categories, benefits, and pricing FAQs |
| `/resources` | **Resources & Insights**| Knowledge base, video tutorials, blog insights, and digital signage guides |
| `/integrations` | **App Integrations** | Hero showcase, category breakdowns, and interactive filterable integration directory (Salesforce, Power BI, Canva, Trello, Grafana, Jira, Google, Asana) |

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js**: `v20.x` or `v22.x` recommended
- **npm**: `v10.x` or higher

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone git@github.com:Rajput00MOHIT/Rocketscreen.git
cd Rocketscreen
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## 📋 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server on port `3001` with `--webpack` |
| `npm run build` | Compiles and builds the production application with static prerendering |
| `npm run start` | Starts the production server |
| `npm run type-check` | Runs the TypeScript compiler (`tsc --noEmit`) to validate types |
| `npm run lint` | Runs ESLint over `src/` to verify code quality and rule compliance |

---

## 🏛️ Project Directory Structure

```
src/
├── app/                  # Next.js App Router (layout, routes, metadata)
│   ├── integrations/     # /integrations page
│   ├── pricing/          # /pricing page
│   ├── product/          # /product page
│   ├── resources/        # /resources page
│   ├── solutions/        # /solutions page
│   ├── layout.tsx        # Global Root Layout (Navbar, styling, metadata)
│   └── page.tsx          # Homepage
├── assets/               # Production assets & illustrations
│   ├── brand/            # Wordmarks, rocket marks, logos
│   ├── integration/      # Integration 3D category assets & hero illustration
│   ├── pricing/          # Pricing 3D cards & hero graphics
│   └── resources/        # Blog images, knowledge icons
├── components/           # Modular component system
│   ├── integrations/     # IntegrationHero, IntegrationCategories, ExploreIntegrations, IntegrationCard
│   ├── pricing/          # PricingHero, PricingPlans, BusinessAppsCategories, PricingBenefits, PricingFAQ
│   ├── resources/        # ResourcesHero, ResourceCategories, BlogInsights
│   ├── marketing/        # Shared sections (BenefitsSection, FAQSection, GettingStartedSection, etc.)
│   ├── layout/           # Shared layout elements (Footer, FixedBottomCTA)
│   ├── navigation/       # Navbar, MobileNavbar, ProductDropdown, NavbarLinks
│   └── ui/               # Design system primitives (Button, Card, Container, Badge, Icon, Heading, Text)
├── features/             # Domain-specific feature modules
│   ├── product/          # Product capabilities, channel creation, player grids
│   └── solutions/        # Solutions hero, spaces data, team clear view
├── lib/                  # Application configuration, constants, and utils
│   ├── config/           # Site metadata, env config
│   ├── constants/        # Route constants (ROUTES), navigation config
│   └── utils/            # cn (Tailwind class merger)
├── styles/               # Design tokens, variables, and global styles
│   ├── globals/          # Tailwind setup, CSS custom properties
│   └── tokens/           # Colors, typography, spacing, shadows, radii, motion
└── types/                # Shared TypeScript definitions
```

For in-depth developer guides, see:
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — Comprehensive architecture and conventions.
- [`COMPONENT_GUIDELINES.md`](./COMPONENT_GUIDELINES.md) — How to build, style, and compose components.
