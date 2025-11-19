# Quick Start Guide

Get your GymCoach landing page running in 3 simple steps!

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js
- React
- Framer Motion
- Three.js & React Three Fiber
- TailwindCSS
- Lucide React (icons)

## Step 2: Run Development Server

```bash
npm run dev
```

Your site will be available at: **http://localhost:3000**

## Step 3: Build for Production

```bash
npm run build
```

This creates an optimized static site in the `out/` directory.

## What You Get

✅ Stunning 3D animated landing page
✅ 7 fully designed sections
✅ Smooth scroll animations
✅ Mobile responsive design
✅ Premium gradient effects
✅ Glassmorphism UI elements
✅ Interactive hover states
✅ Production-ready code

## Key Features by Section

### 1. Navbar
- Sticky positioning
- Smooth scroll links
- Mobile menu
- Gradient logo

### 2. Hero Section
- 3D rotating dumbbell (Three.js)
- Animated text
- Dual CTA buttons
- Stats counter
- Gradient backgrounds

### 3. Programs Section
- 4 animated cards
- Hover effects
- Icon integration
- Scroll reveal animations

### 4. Trainers Section
- Team showcase
- Profile cards
- Rating system
- Expertise tags
- Booking buttons

### 5. Testimonials Section
- Client stories
- Carousel navigation
- Star ratings
- Profile images

### 6. About Section
- Feature highlights
- Statistics
- CTA buttons
- Newsletter signup

### 7. Footer
- Social links
- Quick navigation
- Contact information
- Newsletter form

## Customization Tips

### Change Colors
Edit `tailwind.config.ts` and `app/globals.css`

### Update Images
Replace Pexels URLs in component files with your own images

### Modify Content
Edit text directly in each component file

### Add New Sections
Create new components in `components/` folder

## Folder Structure

```
project/
├── app/
│   ├── globals.css      # Styles
│   ├── layout.tsx       # Layout
│   └── page.tsx         # Home page
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── DumbbellScene.tsx (3D)
│   ├── Programs.tsx
│   ├── Trainers.tsx
│   ├── Testimonials.tsx
│   ├── About.tsx
│   └── Footer.tsx
└── package.json
```

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Type Errors
```bash
npm run typecheck
```

## Next Steps

1. Replace placeholder images with real photos
2. Update trainer profiles with your team
3. Add real testimonials
4. Connect contact forms to your backend
5. Deploy to Vercel/Netlify

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts to deploy your site!

---

**Need Help?** Check the full README.md for detailed documentation.

Enjoy your stunning gym training landing page! 🎉
