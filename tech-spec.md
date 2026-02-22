# Doccure - Technical Specification Document

## 1. Tech Stack Overview

| Category | Technology |
|----------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 3.4 |
| UI Components | shadcn/ui |
| Animation | Framer Motion |
| Icons | Lucide React |
| Routing | React Router DOM v6 |
| State | React Hooks (useState, useEffect) |

## 2. Tailwind Configuration Extensions

```javascript
// tailwind.config.js extensions
{
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0EA5E9',
          dark: '#0284C7',
          light: '#E0F2FE',
        },
        secondary: '#06B6D4',
        accent: '#10B981',
        dark: '#0F172A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'count-up': 'countUp 2s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
}
```

## 3. Component Inventory

### Shadcn/UI Components (Pre-installed)
| Component | Usage | Customization |
|-----------|-------|---------------|
| Button | CTAs, form submissions | Custom colors, sizes |
| Input | Form fields | Border radius, focus states |
| Select | Dropdowns | Custom styling |
| Card | Doctor cards, blog cards | Shadow, hover effects |
| Accordion | FAQ section | Custom icons |
| Dialog | Mobile menu | Slide-in animation |
| Tabs | Doctor profile | Custom styling |
| Badge | Labels, tags | Pill shape |
| Avatar | User images | Sizes |
| Sheet | Mobile navigation | Slide from right |

### Custom Components

#### Layout Components
| Component | Props | Description |
|-----------|-------|-------------|
| `Navbar` | - | Fixed navigation with dropdowns |
| `Footer` | - | Multi-column footer with newsletter |
| `Layout` | `children` | Page wrapper with navbar/footer |
| `ScrollToTop` | - | Floating scroll button |

#### Section Components
| Component | Props | Description |
|-----------|-------|-------------|
| `HeroSection` | - | Hero with search, stats, doctor image |
| `ServiceCategories` | - | Icon grid with hover effects |
| `SpecialtiesCarousel` | - | Horizontal scrolling specialty cards |
| `FeaturedDoctors` | - | Doctor cards grid |
| `WhyChooseUs` | - | Feature grid section |
| `WhyBookWithUs` | - | Dark section with accordion |
| `Testimonials` | - | Customer review cards |
| `StatsCounter` | - | Animated statistics |
| `TrustedCompanies` | - | Logo marquee |
| `FAQSection` | - | Accordion FAQ |
| `AppDownload` | - | CTA with phone mockups |
| `BlogArticles` | - | Blog card grid |
| `CTABanner` | - | Contact banner |

#### Page Components
| Component | Route | Description |
|-----------|-------|-------------|
| `HomePage` | `/` | Landing page with all sections |
| `LoginPage` | `/login` | Login form page |
| `RegisterPage` | `/register` | Registration form page |
| `SearchDoctorsPage` | `/search-doctors` | Doctor listing with filters |
| `DoctorProfilePage` | `/doctor/:id` | Individual doctor profile |

#### Shared Components
| Component | Props | Description |
|-----------|-------|-------------|
| `SectionBadge` | `text: string` | Blue pill badge |
| `SectionTitle` | `title: string, subtitle?: string` | Section heading |
| `DoctorCard` | `doctor: Doctor` | Reusable doctor card |
| `SpecialtyCard` | `specialty: Specialty` | Specialty carousel card |
| `TestimonialCard` | `testimonial: Testimonial` | Review card |
| `BlogCard` | `blog: Blog` | Blog article card |
| `StatItem` | `value: number, label: string, suffix?: string` | Counter stat |

## 4. Animation Implementation Plan

| Interaction | Tech | Implementation |
|-------------|------|----------------|
| Page Load | Framer Motion | `AnimatePresence` + staggered children |
| Hero Text Reveal | Framer Motion | `variants` with staggerChildren: 0.1 |
| Hero Image Float | CSS Animation | `animate-float` keyframe |
| Stats Pop-in | Framer Motion | `scale: [0.8, 1.1, 1]` with spring |
| Card Hover | Tailwind + FM | `whileHover={{ y: -4, shadow }}` |
| Button Hover | Tailwind | `hover:scale-102 transition-transform` |
| Scroll Reveal | Framer Motion | `whileInView` with viewport once |
| Counter Animation | Custom Hook | `useCountUp` with requestAnimationFrame |
| Dropdown | Framer Motion | `AnimatePresence` + height animation |
| Carousel | Custom | CSS scroll-snap + JS navigation |
| Accordion | Framer Motion | `AnimatePresence` + height auto |
| Mobile Menu | Framer Motion | Slide from right with backdrop |

### Animation Timing Reference
| Animation | Duration | Easing |
|-----------|----------|--------|
| Fade In | 300ms | ease-out |
| Slide Up | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scale | 200ms | ease-out |
| Hover | 200ms | ease-out |
| Page Transition | 400ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Counter | 2000ms | ease-out |

## 5. Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   └── images/
│       ├── doctors/
│       ├── specialties/
│       ├── blog/
│       └── illustrations/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── layout/          # Navbar, Footer, Layout
│   │   ├── sections/        # Page sections
│   │   └── shared/          # Reusable components
│   ├── hooks/
│   │   ├── useCountUp.ts
│   │   ├── useScrollPosition.ts
│   │   └── useInView.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── data.ts          # Mock data
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── SearchDoctorsPage.tsx
│   │   └── DoctorProfilePage.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 6. Package Installation List

```bash
# Animation library
npm install framer-motion

# Icons
npm install lucide-react

# Routing
npm install react-router-dom

# Utilities
npm install clsx tailwind-merge
```

## 7. Data Types

```typescript
// types/index.ts

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  votes: number;
  fees: number;
  clinic: string;
  location: string;
  availability: string[];
  isAvailableToday: boolean;
}

interface Specialty {
  id: string;
  name: string;
  image: string;
  doctorCount: number;
  icon: string;
}

interface Testimonial {
  id: string;
  name: string;
  image: string;
  rating: number;
  title: string;
  content: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: {
    day: string;
    month: string;
  };
}

interface Service {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface Stat {
  value: number;
  label: string;
  suffix: string;
}
```

## 8. Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, hamburger menu |
| Tablet | 640-1024px | 2 columns, condensed nav |
| Desktop | > 1024px | Full layout, all features |

## 9. Performance Considerations

1. **Images**: Use WebP format with fallbacks, lazy loading
2. **Animations**: Use `transform` and `opacity` only
3. **Code Splitting**: Route-based splitting with React.lazy
4. **Fonts**: Preload Inter font, use font-display: swap
5. **CSS**: Purge unused Tailwind classes in production
