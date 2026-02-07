# Tribal Art Decorations - Usage Guide

## Overview
Creative ways to use your 5 tribal art images (`test1.png` - `test5.png`) as decorative elements throughout your website.

## Available Components

### 1. **FloatingTribalArt** - Floating Background Decorations
Displays tribal art as subtle floating animated elements in the background.

```jsx
import { FloatingTribalArt } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<FloatingTribalArt images={tribalArtImages} />
```

**Features:**
- 5 images positioned at different locations
- Gentle floating animation
- Low opacity (10%) for subtle effect
- Fixed positioning, doesn't interfere with content

---

### 2. **TribalArtBorder** - Decorative Borders
Creates elegant borders with tribal art patterns.

```jsx
import { TribalArtBorder } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<div className="relative">
  <TribalArtBorder images={tribalArtImages} position="top" />
  {/* Your content */}
</div>
```

**Props:**
- `position`: "top", "bottom", "left", or "right"
- `images`: Array of tribal art images
- `className`: Additional CSS classes

---

### 3. **TribalArtDivider** - Section Dividers
Elegant dividers between sections with animated tribal art.

```jsx
import { TribalArtDivider } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<TribalArtDivider image={tribalArtImages[0]} />
```

**Features:**
- Horizontal line with centered tribal art
- Gentle rotation animation
- Perfect between major sections

---

### 4. **TribalArtCorner** - Corner Decorations
Adds decorative tribal art to corners of sections or cards.

```jsx
import { TribalArtCorner } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<div className="relative">
  <TribalArtCorner image={tribalArtImages[0]} corner="top-left" size={120} />
  <TribalArtCorner image={tribalArtImages[1]} corner="bottom-right" size={120} />
  {/* Your content */}
</div>
```

**Props:**
- `corner`: "top-left", "top-right", "bottom-left", "bottom-right"
- `size`: Size in pixels (default: 120)
- `image`: Single tribal art image

---

### 5. **TribalArtMarquee** - Scrolling Banner
Creates an infinite scrolling banner of tribal art.

```jsx
import { TribalArtMarquee } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<TribalArtMarquee images={tribalArtImages} speed={30} />
```

**Props:**
- `speed`: Animation speed in seconds (default: 30)
- `images`: Array of tribal art images

---

## Implementation Examples

### Example 1: Add to Homepage Layout

```jsx
// In app/(user)/page.jsx or layout.jsx
import { FloatingTribalArt } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

export default function Home() {
  return (
    <>
      <FloatingTribalArt images={tribalArtImages} />
      <Hero />
      <LatestProducts />
      <Footer />
    </>
  );
}
```

### Example 2: Section Dividers

```jsx
import { TribalArtDivider } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<Hero />
<TribalArtDivider image={tribalArtImages[0]} />
<LatestProducts />
<TribalArtDivider image={tribalArtImages[1]} />
<Newsletter />
```

### Example 3: Decorative Borders on Hero

```jsx
// In Hero.jsx
import { TribalArtBorder, TribalArtCorner } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

const Hero = () => {
  return (
    <div className='relative mx-6'>
      <TribalArtBorder images={tribalArtImages} position="top" />
      
      <div className='relative ...'>
        <TribalArtCorner image={tribalArtImages[0]} corner="top-left" />
        <TribalArtCorner image={tribalArtImages[1]} corner="bottom-right" />
        
        {/* Hero content */}
      </div>
    </div>
  );
};
```

### Example 4: Footer with Marquee

```jsx
// In Footer.jsx
import { TribalArtMarquee } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<footer>
  <TribalArtMarquee images={tribalArtImages} speed={25} />
  {/* Footer content */}
</footer>
```

### Example 5: Product Card Corners

```jsx
// In ProductCard.jsx
import { TribalArtCorner } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

<div className="relative product-card">
  <TribalArtCorner 
    image={tribalArtImages[Math.floor(Math.random() * 5)]} 
    corner="top-right" 
    size={80} 
  />
  {/* Product content */}
</div>
```

## Styling Tips

### Adjust Opacity
All components have default opacity. You can override with className:

```jsx
<FloatingTribalArt images={tribalArtImages} className="opacity-5" />
```

### Color Tinting
Add color filters to match your theme:

```jsx
<TribalArtMarquee 
  images={tribalArtImages} 
  className="[&_img]:sepia [&_img]:hue-rotate-15" 
/>
```

### Responsive Visibility
Hide on mobile if needed:

```jsx
<FloatingTribalArt images={tribalArtImages} className="hidden md:block" />
```

## Removing Backgrounds

If you want to remove backgrounds from your images:

1. **Use an online tool:**
   - remove.bg
   - Adobe Express Background Remover
   - Canva Background Remover

2. **Save as PNG** with transparency

3. **Replace the original files** in `src/assets/`

4. The components will automatically use the transparent versions!

## Best Practices

✅ **DO:**
- Use sparingly for elegance
- Keep opacity low (10-30%) for subtle effects
- Match the cream and gold theme
- Use different images in different sections

❌ **DON'T:**
- Overuse - too many decorations can be distracting
- Use high opacity - keep it subtle
- Place over important content
- Use the same image repeatedly in one view

## Quick Start

Add floating decorations to your homepage:

```jsx
// In app/(user)/layout.jsx
import { FloatingTribalArt } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

export default function Layout({ children }) {
  return (
    <div className="relative">
      <FloatingTribalArt images={tribalArtImages} />
      {children}
    </div>
  );
}
```

That's it! Your tribal art will now float elegantly in the background! 🎨
