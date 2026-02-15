# 💕 Valentine's Sketch Pad

A creative and interactive Valentine's Day application built with React and Vite. Draw a heart shape on the canvas to trigger magical surprise animations!

## Features

✨ **Interactive Canvas Drawing** - Use your mouse to draw freely on the canvas with a beautiful red brush

❤️ **Heart Detection** - The app intelligently detects when you draw a heart shape

🎆 **Magical Transformations** - When a heart is detected, random surprise animations trigger:
- **Fireworks** - Twinkling sparkles burst across the screen
- **Confetti** - Colorful pieces fall from the sky
- **Floating Hearts** - Animated hearts float upward with rotation

🎨 **Beautiful UI** - Gradient background, smooth animations, and an intuitive interface

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## How to Use

1. **Draw on the Canvas** - Click and drag your mouse to draw
2. **Draw a Heart** - Try to draw a heart shape
3. **See the Magic** - When the app detects your heart, a surprise animation will trigger!
4. **Clear and Repeat** - Click the "✨ Clear Canvas" button to start over

## Project Structure

```
src/
├── App.jsx                 # Main app component with canvas and heart detection
├── App.css                 # Main app styles
├── index.css              # Global styles
├── main.jsx               # React entry point
└── components/
    ├── Fireworks.jsx      # Fireworks animation component
    ├── Fireworks.css      # Fireworks styles
    ├── Confetti.jsx       # Confetti animation component
    ├── Confetti.css       # Confetti styles
    ├── FloatingHearts.jsx # Floating hearts animation component
    └── FloatingHearts.css # Floating hearts styles
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Animations and styling

## Tips for Drawing a Heart

- Make a curved shape with two bumps at the top
- Draw it with a continuous motion for better detection
- The app is looking for heart-like proportions, so don't worry if it's not perfect!

## Customization

You can customize the app by modifying:
- Canvas brush color and size in `App.jsx`
- Animation colors and speeds in the component CSS files
- Detection sensitivity in the `detectShape()` function
- Background gradients in `App.css`

## License

This project is open source and available for personal and commercial use.

---

Made with 💗 for Valentine's Day 2026
