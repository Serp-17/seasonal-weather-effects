# Seasonal Effects - Usage Guide

## 🚀 Quick Start

### Installation
```bash
npm install seasonal-effects
```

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

// Clean up
snowEffect.destroy();
leavesEffect.destroy();
```

## 🎨 Effect Types

### Snow Effect
- **Colors**: White and light blue particles
- **Shape**: Circular with subtle glow
- **Animation**: Gentle falling motion
- **Wind**: Creates realistic drift

### Leaves Effect
- **Colors**: Autumn colors (red, orange, yellow, green, brown)
- **Shape**: SVG leaf shapes with rotation
- **Animation**: Swaying motion with wind
- **Movement**: More dynamic patterns

## ⚙️ Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `type` | `'snow' \| 'leaves'` | Required | Type of effect |
| `density` | `'low' \| 'medium' \| 'high'` | `'medium'` | Particle count (20/50/100) |
| `size` | `number` | `12` | Particle size in pixels |
| `speed` | `number` | `1` | Animation speed multiplier |
| `colors` | `string[]` | Auto | Custom colors |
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

  return <div>Your app</div>;
}
```

### Vue
```vue
<template>
  <div>Your app</div>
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

## 🎮 Control Methods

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

## 🎨 Customization

### Custom Colors
```javascript
const effect = initSeasonalEffect({
  type: 'leaves',
  colors: ['#ff0000', '#00ff00', '#0000ff'] // Custom colors
});
```

### Wind Effects
```javascript
const effect = initSeasonalEffect({
  type: 'snow',
  wind: 0.5 // 0 = no wind, 1 = strong wind
});
```

### Performance Optimization
```javascript
// For mobile devices
const effect = initSeasonalEffect({
  type: 'snow',
  density: 'low', // Fewer particles
  size: 8, // Smaller particles
  speed: 0.8 // Slower animation
});
```

## 🧪 Testing

Open `test.html` in your browser to see the effects in action:

```bash
# Serve the test file
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:8000/test.html`

## 📦 Build

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Development build with watch
npm run dev
```

## 🎯 Best Practices

1. **Always clean up**: Call `destroy()` when removing effects
2. **Use appropriate density**: `low` for mobile, `high` for desktop
3. **Consider performance**: Effects use `will-change: transform` for optimization
4. **Auto cleanup**: Enable `autoCleanup: true` for SPA applications
5. **Test on mobile**: Ensure effects don't impact performance

## 🐛 Troubleshooting

### Effects not showing
- Check if container is created (should be `position: fixed`)
- Verify CSS is loaded
- Check browser console for errors

### Performance issues
- Reduce `density` to `'low'`
- Decrease `size` value
- Lower `speed` value
- Check if `will-change: transform` is applied

### Memory leaks
- Always call `destroy()` when removing effects
- Enable `autoCleanup: true`
- Don't create multiple effects without cleaning up

## 📄 License

MIT License - see LICENSE file for details.
