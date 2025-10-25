# Seasonal Effects

A lightweight, dependency-free npm package that adds beautiful DOM-animated seasonal effects (snow and falling leaves) to any website. Works with Vanilla JS, Vue, React, and any other framework.

## ✨ Features

- 🎨 **Two effect types**: Snow and falling leaves
- 🎛️ **Customizable**: Size, speed, density, colors, and wind effects
- 🚀 **Framework agnostic**: Works with any JavaScript framework or vanilla JS
- 📱 **Responsive**: Automatically adapts to screen size
- ⚡ **Performance optimized**: Uses CSS animations and `will-change` for smooth performance
- 🧹 **Auto cleanup**: Automatically removes effects on SPA navigation
- 🎯 **Non-intrusive**: Effects don't interfere with user interactions (`pointer-events: none`)
- 📦 **Zero dependencies**: Only dev dependencies for building

## 🚀 Installation

```bash
npm install seasonal-effects
```

## 📖 Usage

### Basic Usage

```javascript
import { initSeasonalEffect } from 'seasonal-effects';

// Create snow effect
const snowEffect = initSeasonalEffect({
  type: 'snow',
  density: 'medium'
});

// Create leaves effect
const leavesEffect = initSeasonalEffect({
  type: 'leaves',
  density: 'high',
  colors: ['#ff6b35', '#f7931e', '#ffd23f']
});

// Remove effects
snowEffect.destroy();
leavesEffect.destroy();
```

### Advanced Configuration

```javascript
const effect = initSeasonalEffect({
  type: 'snow', // 'snow' or 'leaves'
  density: 'high', // 'low', 'medium', 'high'
  size: 16, // particle size in pixels
  speed: 1.5, // animation speed multiplier
  colors: ['#ffffff', '#f0f8ff', '#e6f3ff'], // custom colors
  wind: 0.5, // wind effect strength (0-1)
  autoCleanup: true // auto cleanup on navigation
});
```

### Control Methods

```javascript
const effect = initSeasonalEffect({ type: 'snow' });

// Pause animation
effect.pause();

// Resume animation
effect.resume();

// Update options
effect.updateOptions({
  density: 'low',
  speed: 0.5
});

// Destroy effect
effect.destroy();
```

### Auto-initialization

You can also auto-initialize effects by adding data attributes to your script tag:

```html
<script src="seasonal-effects.umd.js" 
        data-auto-init 
        data-type="snow" 
        data-density="high">
</script>
```

## 🎨 Effect Types

### Snow Effect
- White and light blue particles
- Circular shape with subtle glow
- Gentle falling animation
- Wind effect creates realistic drift

### Leaves Effect
- Colorful autumn leaves (red, orange, yellow, green, brown)
- SVG leaf shapes with rotation
- Swaying motion with wind effect
- More dynamic movement patterns

## ⚙️ Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `type` | `'snow' \| 'leaves'` | Required | Type of effect to create |
| `density` | `'low' \| 'medium' \| 'high'` | `'medium'` | Number of particles (20/50/100) |
| `size` | `number` | `12` | Particle size in pixels |
| `speed` | `number` | `1` | Animation speed multiplier |
| `colors` | `string[]` | Auto | Custom colors for particles |
| `wind` | `number` | `0` | Wind effect strength (0-1) |
| `autoCleanup` | `boolean` | `true` | Auto cleanup on navigation |

## 🎯 Framework Examples

### React

```jsx
import React, { useEffect } from 'react';
import { initSeasonalEffect } from 'seasonal-effects';

function App() {
  useEffect(() => {
    const effect = initSeasonalEffect({
      type: 'snow',
      density: 'high'
    });

    return () => effect.destroy();
  }, []);

  return <div>Your app content</div>;
}
```

### Vue

```vue
<template>
  <div>Your app content</div>
</template>

<script>
import { initSeasonalEffect } from 'seasonal-effects';

export default {
  mounted() {
    this.effect = initSeasonalEffect({
      type: 'leaves',
      density: 'medium'
    });
  },
  beforeUnmount() {
    this.effect?.destroy();
  }
};
</script>
```

### Vanilla JS

```javascript
// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const effect = initSeasonalEffect({
    type: 'snow',
    density: 'high',
    wind: 0.3
  });

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    effect.destroy();
  });
});
```

## 🏗️ Building

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Development build with watch
npm run dev
```

## 📦 Output

The build process creates:
- `dist/seasonal-effects.es.js` - ES module
- `dist/seasonal-effects.umd.js` - UMD module
- `dist/index.d.ts` - TypeScript definitions

## 🎨 Styling

The package includes CSS classes that you can customize:

```css
/* Snow particles */
.seasonal-snow-particle { /* base styles */ }
.seasonal-snow-small { /* small particles */ }
.seasonal-snow-medium { /* medium particles */ }
.seasonal-snow-large { /* large particles */ }

/* Leaves particles */
.seasonal-leaves-particle { /* base styles */ }
.seasonal-leaves-small { /* small leaves */ }
.seasonal-leaves-medium { /* medium leaves */ }
.seasonal-leaves-large { /* large leaves */ }
```

## 🚀 Performance Tips

- Use `density: 'low'` for better performance on mobile devices
- Set `autoCleanup: true` to prevent memory leaks
- The package uses `will-change: transform` for optimal performance
- Effects automatically pause when the page is not visible

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.
