# चंद्रदीप नारके - समाजसेवक वेबसाइट

A modern, attractive political/social work portfolio website built with React (CRA) and Tailwind via CDN, inspired by chandradeepnarake.com.

## Features
- **Mobile-First Design** - Fully responsive with optimized touch targets and mobile menu
- **Sticky Navbar** - Orange gradient header with smooth scroll behavior
- **13 Complete Sections** - परिचय, थोरांच्या भेटी, विकास कामे, आंदोलने, सामाजिक, शैक्षणिक, महिला, युवक क्रिडा, सहकार, व्हिडिओ गॅलरी, भविष्य योजना, संपर्क
- **Smooth Animations** - Framer Motion for engaging user experience
- **Orange Political Theme** - Matching political branding with gradient effects
- **Touch-Friendly** - Large tap targets and mobile-optimized spacing
- **Fast Performance** - Tailwind CDN with minimal dependencies

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Run the dev server
```bash
npm start
```
The app opens on http://localhost:3000

3. Build for production
```bash
npm run build
```

## Customize
- Update content in `src/components/`.
- Add your images/icons to `src/assets/images/` and `src/assets/icons/`.
- Replace social links in `src/components/Navbar.jsx` with your profiles.

## Notes
- Styling uses Tailwind Play CDN in `public/index.html` for simplicity. For production-grade theming, migrate to a PostCSS Tailwind setup.
