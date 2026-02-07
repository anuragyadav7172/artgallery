# AngledSlider Component - Usage Guide

## Overview
An elegant 3D angled slider component with cream and gold theme styling, perfect for showcasing premium products or images with smooth animations.

## Features
- ✨ 3D perspective with angled cards
- 🎨 Cream and gold themed styling
- 🔄 Infinite auto-scroll animation
- 🖱️ Pause on hover
- 📱 Responsive design
- 🎯 Smooth spring animations
- 💫 Scale and rotate on hover

## Installation

The component requires `framer-motion` for animations:

```bash
npm install framer-motion
```

## Component Location

- **Component**: `src/components/AngledSlider/AngledSlider.jsx`
- **Demo**: `src/components/AngledSlider/AngledSliderDemo.jsx`

## Basic Usage

```jsx
import { AngledSlider } from '@/components/AngledSlider/AngledSlider';

const images = [
  {
    id: 1,
    url: "/path/to/image1.jpg",
    title: "Product Name",
    description: "Product description",
    alt: "Product alt text"
  },
  // Add more images...
];

<AngledSlider items={images} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Array` | **Required** | Array of image objects with `id`, `url`, `title`, `description`, `alt` |
| `speed` | `number` | `40` | Animation duration in seconds for one full loop (higher = slower) |
| `direction` | `"left" \| "right"` | `"left"` | Direction of scroll |
| `containerHeight` | `string` | `"400px"` | Height of the slider container |
| `cardWidth` | `string` | `"300px"` | Width of each card |
| `gap` | `string` | `"40px"` | Gap between cards |
| `angle` | `number` | `20` | 3D skew angle in degrees |
| `hoverScale` | `number` | `1.05` | Scale factor on hover |
| `className` | `string` | `""` | Additional CSS classes |

## Image Object Structure

```typescript
{
  id: string | number;        // Unique identifier
  url: string;                // Image URL or path
  title?: string;             // Optional title (shown on hover)
  description?: string;       // Optional description (shown on hover)
  alt?: string;               // Alt text for accessibility
}
```

## Examples

### Example 1: Basic Slider

```jsx
import { AngledSlider } from '@/components/AngledSlider/AngledSlider';

export default function MyComponent() {
  const images = [
    {
      id: 1,
      url: "/images/product1.jpg",
      title: "Premium Watch",
      alt: "Luxury watch"
    },
    {
      id: 2,
      url: "/images/product2.jpg",
      title: "Designer Bag",
      alt: "Leather bag"
    },
  ];

  return <AngledSlider items={images} />;
}
```

### Example 2: Custom Configuration

```jsx
<AngledSlider 
  items={images}
  speed={25}                    // Faster animation
  direction="right"             // Scroll right
  containerHeight="500px"       // Taller container
  cardWidth="400px"             // Wider cards
  gap="60px"                    // More spacing
  angle={12}                    // Less angle
  hoverScale={1.1}              // More zoom on hover
/>
```

### Example 3: Using Your Own Images

```jsx
const myProducts = [
  {
    id: "prod-1",
    url: "/uploads/my-product-1.jpg",
    title: "Handcrafted Vase",
    description: "Artisan ceramic piece",
    alt: "Ceramic vase"
  },
  {
    id: "prod-2",
    url: "/uploads/my-product-2.jpg",
    title: "Silk Scarf",
    description: "Premium silk material",
    alt: "Luxury scarf"
  },
];

<AngledSlider items={myProducts} speed={30} />
```

## Using in Hero Section

To add the slider to your Hero section:

```jsx
// In Hero.jsx
import { AngledSlider } from '@/components/AngledSlider/AngledSlider';

const Hero = () => {
  const featuredImages = [
    // Your images here
  ];

  return (
    <div>
      {/* Your hero content */}
      
      <div className="my-16">
        <AngledSlider items={featuredImages} />
      </div>
    </div>
  );
};
```

## Theme Styling

The component uses your cream and gold color palette:

- **Card Border**: Antique Gold (`#C2A875`)
- **Background**: Cream gradient (`#FAF7F2` to `#F4EFE8`)
- **Shadow**: Gold-tinted shadow
- **Accent Bar**: Gold gradient (`#C2A875` to `#A88C5D`)
- **Text**: Charcoal (`#2E2E2E`) and Soft Cream (`#FAF7F2`)

## Tips

1. **Image Quality**: Use high-quality images (at least 1000px width)
2. **Aspect Ratio**: Keep images consistent in aspect ratio for best results
3. **Number of Items**: Include at least 4-6 items for smooth infinite scroll
4. **Performance**: Optimize images before uploading (use WebP format)
5. **Accessibility**: Always include `alt` text for screen readers

## Uploading Your Own Images

1. Place your images in the `public/images` folder
2. Reference them with `/images/your-image.jpg`
3. Or use absolute URLs for external images

```jsx
const images = [
  {
    id: 1,
    url: "/images/my-product.jpg",  // Local image
    title: "My Product"
  },
  {
    id: 2,
    url: "https://example.com/image.jpg",  // External image
    title: "External Product"
  }
];
```

## Troubleshooting

**Animation not working?**
- Ensure framer-motion is installed
- Check that items array has at least 3 items

**Images not showing?**
- Verify image paths are correct
- Check Next.js Image optimization settings
- Ensure images are in the public folder or accessible URLs

**Cards overlapping incorrectly?**
- Adjust the `gap` prop
- Modify the `angle` prop for less/more tilt
