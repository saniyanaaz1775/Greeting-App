# 🎉 Glassmorphism Greeting App

A beautiful, modern greeting web application featuring glassmorphism design with animated celebrations.

## ✨ Features

- **Glassmorphism UI**: Beautiful blurred glass effect with soft shadows and rounded corners
- **Centered Layout**: Responsive, centered container design
- **Interactive Form**: Name input with label "Enter Your Name" and "Greet" button
- **Micro-interactions**: Smooth hover effects on the button (lift, scale, shadow)
- **Fading Greeting**: "Hello, [name]!" message fades in elegantly
- **3 Random Animations**: 
  - 🎊 **Confetti**: Colorful pieces falling from the top
  - 🎉 **Poppers**: Streamer-like elements shooting outward
  - 💥 **Bursts**: Circular particle explosion
- **Smart Animation Clearing**: Animations clear properly before the next one runs, preventing overlap

## 📁 Project Structure

```
Greating app/
├── index.html      # Main HTML structure
├── styles.css      # Glassmorphism styles and animations
├── script.js       # JavaScript logic and animation handlers
├── tests.html      # Test suite for verification
└── README.md       # This file
```

## 🚀 How to Run

### Option 1: Direct File Opening (Simplest)
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

### Option 2: Using a Local Server (Recommended)

#### Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Using Node.js (http-server):
```bash
# Install http-server globally (if not already installed)
npm install -g http-server

# Run the server
http-server -p 8000
```

#### Using PHP:
```bash
php -S localhost:8000
```

Then open your browser and navigate to:
- **Main App**: `http://localhost:8000/index.html`
- **Test Suite**: `http://localhost:8000/tests.html`

## 🧪 Running Tests

1. Open `tests.html` in your browser (or via local server)
2. Click "Run All Tests" to verify all features
3. Or run individual test suites:
   - **Test UI Elements**: Verifies all UI components exist
   - **Test Greeting**: Verifies greeting message functionality
   - **Test Animations**: Verifies animation creation
   - **Test Animation Clearing**: Verifies animations don't overlap

## ✅ Test Coverage

The test suite verifies:
- ✅ Glass container exists with proper styling
- ✅ Form elements (label, input, button) are present
- ✅ Greeting message container exists
- ✅ Animation container exists
- ✅ Glassmorphism backdrop-filter is applied
- ✅ UI is properly centered
- ✅ Greeting message displays correctly with name
- ✅ Default greeting works for empty input
- ✅ Animations are created on submit
- ✅ Animation types (confetti, poppers, bursts) are detected
- ✅ Animations clear before new ones start
- ✅ Rapid clicks don't cause overlap

## 🎨 Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox (recent versions)
- ✅ Safari
- ⚠️ Older browsers may not support `backdrop-filter` (will show without blur effect)

## 🔧 Technical Details

- **No Dependencies**: Pure HTML, CSS, and JavaScript
- **Responsive Design**: Works on desktop and mobile devices
- **Performance**: Optimized animations with proper cleanup
- **Accessibility**: Includes ARIA labels and semantic HTML

## 📝 Usage

1. Enter your name in the input field
2. Click the "Greet" button
3. Watch the greeting message fade in
4. Enjoy one of three random celebration animations!
5. Click again to see a different animation

## 🐛 Troubleshooting

**Animations not showing?**
- Ensure JavaScript is enabled
- Check browser console for errors
- Try refreshing the page

**Glass effect not visible?**
- Update to a modern browser
- Check if `backdrop-filter` is supported

**Tests failing?**
- Ensure you're running via a local server (not file://)
- Check browser console for errors
- Verify all files are in the same directory

## 📄 License

Free to use and modify for personal or commercial projects.
