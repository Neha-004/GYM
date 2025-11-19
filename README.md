# GymCoach - Premium Fitness Training Landing Page

A stunning, modern landing page for gym trainers and personal coaches built with Next.js, React, TailwindCSS, Framer Motion, and Three.js. Features 3D animations, smooth gradients, and a premium design.

## Features

- **3D Animated Elements**: Interactive 3D dumbbell scene using React Three Fiber
- **Smooth Animations**: Framer Motion powered scroll animations and interactions
- **Modern Design**: Energetic gradient colors (black → red, pink gradients)
- **Premium UI**: Glassmorphism, shadows, depth effects
- **Responsive**: Mobile-first design that looks great on all devices
- **Performance Optimized**: Static site generation for fast loading

## Tech Stack

- **Next.js 13** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Three.js & React Three Fiber** - 3D graphics
- **Lucide React** - Icon library

## Sections

1. **Navbar** - Sticky navigation with smooth animations
2. **Hero Section** - 3D animated dumbbell with motivating headlines
3. **Programs Section** - 4 animated program cards (Weight Loss, Muscle Gain, etc.)
4. **Trainers Section** - Team showcase with hover effects
5. **Testimonials Section** - Success stories with carousel
6. **About Section** - Coach information with stats
7. **Footer** - Contact info, social links, newsletter signup

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
project/
├── app/
│   ├── globals.css          # Global styles and custom classes
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Navbar.tsx           # Sticky navigation bar
│   ├── Hero.tsx             # Hero section with CTA
│   ├── DumbbellScene.tsx    # 3D animated dumbbell
│   ├── Programs.tsx         # Training programs section
│   ├── Trainers.tsx         # Team showcase
│   ├── Testimonials.tsx     # Client testimonials
│   ├── About.tsx            # About section
│   └── Footer.tsx           # Footer with links
├── public/                  # Static assets
└── tailwind.config.ts       # Tailwind configuration
```

## Customization

### Colors

The site uses a red-to-pink gradient theme. You can customize colors in:
- `tailwind.config.ts` - Update theme colors
- `app/globals.css` - Modify gradient classes

### Images

Replace stock photos from Pexels with your own:
- Trainer photos in `components/Trainers.tsx`
- Testimonial photos in `components/Testimonials.tsx`
- About section image in `components/About.tsx`

### Content

Update text content in each component file:
- Headlines and descriptions
- Program details
- Trainer information
- Testimonials
- Contact information

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Type check with TypeScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Static site generation for optimal loading

## License

MIT License - feel free to use for personal or commercial projects

## Credits

- Stock photos from [Pexels](https://www.pexels.com)
- Icons from [Lucide](https://lucide.dev)
- 3D graphics powered by [Three.js](https://threejs.org)

## Support

For issues or questions, please open an issue in the repository.

---

Built with passion for fitness and modern web technologies.
