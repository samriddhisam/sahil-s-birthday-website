# 25 Years of Bliss - Isha-Style Interface Rebuild

## 🎉 Overview

This is a complete rebuild of the "25 Years of Bliss" birthday website for Sahil, featuring an **Isha/sadhguru.org-inspired layout structure** while maintaining all original content, colors, animations, and gamification features.

### Design Philosophy

- **Layout Structure**: Inspired by sadhguru.org (top navbar with dropdowns, large hero sections, two-column content blocks, elegant spacing)
- **Visual Theme**: Original "25 Years of Bliss" bright multicolor gradients, floating hearts, glowing portrait
- **Content**: 100% original - all galleries, dreams, messages, and personal content
- **Technology**: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, Zustand

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx                 # Root layout with Navbar + FloatingHearts
│   ├── page.tsx                   # Landing page with Hero
│   ├── globals-new.css            # New CSS with Isha-style + original animations
│   ├── dashboard/
│   │   └── page.tsx               # Dashboard with sidebar layout
│   ├── flashback/
│   │   └── page.tsx               # 25 Years Flashback (galleries)
│   ├── dreams/
│   │   └── page.tsx               # Dreams vision board
│   ├── devotional/
│   │   └── page.tsx               # Devotional experience
│   ├── mood-galaxy/
│   │   └── page.tsx               # Mood Galaxy feature
│   └── chess/
│       └── page.tsx               # Chess game
├── components/
│   ├── isha-layout/
│   │   ├── Navbar.tsx             # ✅ CREATED - Isha-style nav with dropdowns
│   │   ├── Hero.tsx               # ✅ CREATED - Landing hero with portrait
│   │   ├── FloatingHearts.tsx     # ✅ CREATED - Ambient hearts + easter eggs
│   │   ├── MessageConsole.tsx     # ✅ CREATED - Typewriter messages
│   │   ├── Sidebar.tsx            # Dashboard sidebar
│   │   ├── GalleryCard.tsx        # Gallery thumbnail cards
│   │   ├── ModalGallery.tsx       # Full-screen gallery modal
│   │   ├── DreamCard.tsx          # Dream vision cards
│   │   ├── XPProgress.tsx         # XP bar and level display
│   │   ├── BadgeToast.tsx         # Badge unlock animations
│   │   ├── NamaskaramFAB.tsx      # Floating action button for blessings
│   │   └── Footer.tsx             # Site footer
│   ├── devotional/                # Existing devotional components
│   ├── MoodGalaxy.tsx             # Existing mood galaxy
│   └── ChessGame.tsx              # Existing chess (needs 100+ move fix)
├── lib/
│   ├── config.ts                  # ✅ CREATED - Central site configuration
│   └── badges.ts                  # ✅ CREATED - Gamification with Zustand
├── public/
│   ├── static/images/             # All gallery and dream images
│   └── sounds/
│       └── temple-bell.mp3        # Audio files
└── package.json                   # ✅ UPDATED - Added Zustand
```

---

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

**New dependency added**: `zustand` (for state management)

### 2. Update globals.css

Rename `app/globals-new.css` to `app/globals.css` or merge the content.

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

---

## 📋 Implementation Checklist

### ✅ Completed Components

- [x] `lib/config.ts` - Central configuration
- [x] `lib/badges.ts` - Gamification system with Zustand
- [x] `app/globals-new.css` - Complete CSS with Isha-style + original animations
- [x] `components/isha-layout/Navbar.tsx` - Top navigation with dropdowns
- [x] `components/isha-layout/Hero.tsx` - Landing page hero
- [x] `components/isha-layout/FloatingHearts.tsx` - Ambient hearts + easter eggs
- [x] `components/isha-layout/MessageConsole.tsx` - Typewriter messages

### 🔨 To Be Completed

#### High Priority

- [ ] **Fix Chess Game** - Support 100+ moves (add move history tracking)
- [ ] **app/layout.tsx** - New root layout integrating Navbar + FloatingHearts
- [ ] **app/page.tsx** - Landing page using Hero component
- [ ] **Dashboard Page** - Two-column layout with sidebar
- [ ] **Flashback Page** - Gallery grid with modals
- [ ] **Dreams Page** - Vision board with dream cards

#### Medium Priority

- [ ] **Sidebar Component** - Shows XP, badges, navigation
- [ ] **GalleryCard Component** - Thumbnail with hover effects
- [ ] **ModalGallery Component** - Full-screen image viewer
- [ ] **DreamCard Component** - Vision board cards
- [ ] **XPProgress Component** - Progress bar for current level
- [ ] **BadgeToast Component** - Unlock animations

#### Low Priority

- [ ] **NamaskaramFAB** - Floating action button
- [ ] **Footer** - Site footer with signature
- [ ] **Devotional/Mood/Chess Pages** - Integrate existing components

---

## 🎨 Key Design Patterns

### 1. Isha-Style Layout Structure

```tsx
// Example page structure
<div className="min-h-screen">
  <Navbar /> {/* Sticky top nav */}
  
  <main>
    {/* Hero Section - Full viewport */}
    <section className="min-h-screen flex items-center">
      <div className="container-isha">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Image/Visual */}
          {/* Right: Content */}
        </div>
      </div>
    </section>

    {/* Content Sections - Generous spacing */}
    <section className="py-24">
      <div className="container-isha">
        {/* Two-column content blocks */}
      </div>
    </section>
  </main>

  <Footer />
</div>
```

### 2. Gamification Integration

```tsx
import { useGameStore } from '@/lib/badges'

function Component() {
  const { xp, currentLevel, unlockGallery, addXP } = useGameStore()
  
  const handleGalleryView = (galleryId: string) => {
    unlockGallery(galleryId) // Auto adds XP and badge
  }
}
```

### 3. Using Central Config

```tsx
import { siteConfig } from '@/lib/config'

// Access galleries
siteConfig.galleries.map(gallery => (
  <GalleryCard key={gallery.id} gallery={gallery} />
))

// Access dreams
siteConfig.dreams.map(dream => (
  <DreamCard key={dream.id} dream={dream} />
))
```

---

## 🎯 Chess Game Fix (100+ Moves)

### Current Issue
The chess game stops working after 2 moves due to state management issues.

### Solution
Already started - added `moveHistory` state:

```tsx
const [moveHistory, setMoveHistory] = useState<string[]>([])
```

### Complete Fix Needed

1. **Track all moves** in `moveHistory`
2. **Prevent repeated position** (threefold repetition)
3. **Add 50-move rule** check
4. **Improve AI depth** for longer games
5. **Add move validation** for all edge cases

Reference: The existing `ChessGame.tsx` has good foundation - just needs move history integration.

---

## 🎨 CSS Variables Reference

```css
/* From globals-new.css */

/* Gradients */
--gradient-love: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
--gradient-dream: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

/* Colors */
--color-primary: #f5576c;
--color-secondary: #4facfe;

/* Typography */
--font-heading: 'Playfair Display', serif;
--font-display: 'Orbitron', sans-serif;
--font-body: 'Inter', sans-serif;

/* Spacing (Isha-style) */
--spacing-section: 120px;
--spacing-card: 32px;
```

---

## 📱 Responsive Design

All components should use Tailwind's responsive classes:

```tsx
<div className="
  grid grid-cols-1      {/* Mobile: 1 column */}
  md:grid-cols-2        {/* Tablet: 2 columns */}
  lg:grid-cols-3        {/* Desktop: 3 columns */}
  gap-6
">
```

---

## 🎮 Gamification System

### XP Awards

- Viewing gallery: `30 XP` (auto-triggered via `unlockGallery`)
- Unlocking dream: `50 XP` (auto-triggered via `unlockDream`)
- Chess win: `100 XP`
- Heart collection: `5 XP` each
- Mood change: `20 XP`

### Level Thresholds

```
Level 0: 0 XP - Journey Begins
Level 1: 100 XP - Memory Keeper
Level 2: 250 XP - Dream Seeker
Level 3: 500 XP - Love Explorer
Level 4: 750 XP - Life Adventurer
Level 5: 1000 XP - Heart Guardian
```

### Special Badges

- ♔ Chess Master
- 🌌 Mood Explorer
- 🙏 Devotee
- 💖 Heart Collector (25 hearts)
- 🏆 Completionist (everything unlocked)

---

## 🎵 Audio Integration

### Background Music

```tsx
<audio ref={audioRef} loop>
  <source src={siteConfig.backgroundMusicUrl} />
</audio>
```

### Bell Sound (Namaskaram)

```tsx
const bellSound = new Audio('/sounds/temple-bell.mp3')
bellSound.play()
```

---

## 🔐 Data Persistence

Using Zustand with localStorage:

```tsx
// lib/badges.ts
export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({ ... }),
    {
      name: '25-years-bliss-game-state', // localStorage key
    }
  )
)
```

Data persists across page reloads!

---

## 🎨 Animation Examples

### Framer Motion Entrance

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  {content}
</motion.div>
```

### Hover Effects

```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -4 }}
  whileTap={{ scale: 0.95 }}
>
  {card}
</motion.div>
```

### Stagger Children

```tsx
<motion.div
  variants={{
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }}
  initial="hidden"
  animate="show"
>
  {children.map(child => (
    <motion.div variants={itemVariants}>
      {child}
    </motion.div>
  ))}
</motion.div>
```

---

## 🌟 Key Features to Implement

### 1. Gallery Modal

When gallery card is clicked:
- Full-screen overlay
- Image carousel with arrows
- Caption display
- XP awarded on first view
- Badge unlocked

### 2. Dream Vision Board

- Large cards with dream images
- "Claim Dream" button
- Modal with multiple images
- XP + badge on unlock

### 3. Dashboard Sidebar

```tsx
<aside className="sticky top-24 h-fit">
  <div className="card-isha space-y-6">
    {/* Level badge */}
    <div className="text-center">
      <div className="w-24 h-24 mx-auto bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
        {currentLevel}
      </div>
      <p>{levelTitle}</p>
    </div>

    {/* XP Progress */}
    <div>
      <div className="flex justify-between mb-2">
        <span>XP</span>
        <span>{xp}/{nextLevelXP}</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div className="xp-bar h-full" style={{ width: `${progress}%` }} />
      </div>
    </div>

    {/* Badges */}
    <div>
      <h3>Badges ({badges.length})</h3>
      <div className="grid grid-cols-3 gap-2">
        {badges.map(badge => (
          <div className="text-3xl">{badge.emoji}</div>
        ))}
      </div>
    </div>
  </div>
</aside>
```

---

## 🐛 Known Issues & Fixes

### 1. Chess Game - 2 Move Limit

**Fix**: Add proper move history tracking and state cleanup

### 2. Image Loading

All images in `/public/static/images/` - use Next.js Image component:

```tsx
<Image
  src="/static/images/portrait.jpg"
  alt="Portrait"
  width={400}
  height={400}
  className="rounded-full"
/>
```

### 3. Zustand Hydration

Zustand with persist can cause hydration mismatch. Use:

```tsx
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) return null
```

---

## 📚 Component Template

```tsx
'use client'

/**
 * ComponentName
 * Description of purpose
 */

import { motion } from 'framer-motion'
import { useGameStore } from '@/lib/badges'
import { siteConfig } from '@/lib/config'

interface ComponentNameProps {
  // props
}

export default function ComponentName({ }: ComponentNameProps) {
  const { xp, addXP } = useGameStore()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card-isha"
    >
      {/* Content */}
    </motion.div>
  )
}
```

---

## 🎯 Next Steps

1. **Update `app/layout.tsx`** - Integrate Navbar + FloatingHearts + globals-new.css
2. **Create `app/page.tsx`** - Use Hero component
3. **Build Dashboard** - Create sidebar + main content layout
4. **Implement Gallery System** - Cards + Modal
5. **Add Dreams Section** - Vision board cards
6. **Fix Chess Game** - Move history tracking
7. **Test & Polish** - Ensure all features work

---

## 💡 Tips

- Use `container-isha` class for max-width containers
- Use `card-isha` class for elevated cards
- All animations should respect `prefers-reduced-motion`
- Test localStorage persistence
- Ensure mobile responsiveness

---

## 📞 Support

For questions about:
- **Layout**: Reference sadhguru.org structure
- **Content**: Check `lib/config.ts`
- **Gamification**: See `lib/badges.ts`
- **Styling**: Review `app/globals-new.css`

---

**Created with ❤️ for Sahil's 25th Birthday**

*Layout inspired by sadhguru.org • Content & design original to 25 Years of Bliss*

