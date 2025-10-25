# 🧪 Testing Guide

## 🚀 Quick Test

Open these URLs in your browser (server running on http://localhost:8000):

### 1. **http://localhost:8000/simple-test.html**
- ✅ **Guaranteed to work** - uses inline code
- Basic snow and leaves effects
- Quick test to verify functionality

### 2. **http://localhost:8000/demo.html** 
- 🎨 **Full featured demo** - uses ES module
- Interactive configurator
- All customization options
- Beautiful UI

### 3. **http://localhost:8000/test-umd.html**
- 📦 **UMD version test**
- Alternative loading method
- Good for compatibility testing

## 🎛️ Configuration Options

The demo page includes a full configurator with:

- **Effect Type**: Snow ❄️ or Leaves 🍂
- **Density**: Low (20) / Medium (50) / High (100) particles
- **Size**: 6-30px particle size
- **Speed**: 0.1-3.0x animation speed
- **Wind**: 0-2.0 wind effect strength
- **Colors**: Custom color palette (comma-separated hex codes)

## 🔧 What's Fixed

### ✅ Random Positioning
- Particles now spawn randomly across the entire width
- Start at different heights above the screen
- More natural distribution

### ✅ Improved Animation
- Variable speed for each particle
- Smoother wind effects
- Better rotation for leaves
- More realistic movement patterns

### ✅ Interactive Configurator
- Real-time slider value updates
- Apply configuration button
- Custom color support
- All options accessible via UI

## 🎯 Expected Behavior

1. **Particles should fall from random positions** at the top
2. **Different speeds** for each particle (realistic variation)
3. **Wind effects** should create gentle swaying motion
4. **Leaves should rotate** as they fall
5. **No interference** with page interactions (pointer-events: none)
6. **Smooth performance** with will-change: transform

## 🐛 Troubleshooting

### If particles don't appear:
1. Check browser console for errors
2. Try the simple-test.html first
3. Verify the module loaded successfully

### If particles fall in one spot:
1. This was the original bug - now fixed!
2. Particles should spawn randomly across width
3. Each particle should have different starting position

### If performance is poor:
1. Reduce density to "Low"
2. Decrease particle size
3. Lower speed setting
4. Check if will-change: transform is applied

## 📊 Performance Tips

- **Mobile**: Use density="low", size=8-12px
- **Desktop**: Can handle density="high", size=12-20px
- **Animation**: Speed 0.5-1.5 works best
- **Wind**: 0.2-0.8 for subtle effects

## 🎨 Custom Colors

For leaves, try these color combinations:
- **Autumn**: `#ff6b35,#f7931e,#ffd23f,#8b4513`
- **Spring**: `#06ffa5,#32cd32,#98fb98,#90ee90`
- **Winter**: `#ffffff,#f0f8ff,#e6f3ff,#b0c4de`
- **Summer**: `#ffd700,#ffa500,#ff6347,#ff1493`

The configurator makes it easy to experiment with different settings!
