# Teleprompter App

A lightweight, browser‑based teleprompter built with **Vite + React**. Upload a plain `.txt` script and control scrolling speed, font size, margins, and light/dark theme. Settings persist across sessions.

## Features
- Drag‑and‑drop or file‑picker upload of `.txt` files
- Full‑screen scrolling text with play/pause (Spacebar) and manual scroll while paused
- Adjustable speed, font size, and side margins (both left and right)
- Light/Dark mode toggle (applies globally)
- Settings saved to `localStorage`
- Responsive design with modern UI components (lucide‑react icons)

## Prerequisites
- Node.js (>=18) and npm

## Installation
```bash
# Clone the repository (or copy the project folder)
git clone <repo‑url> teleprompter-app
cd teleprompter-app

# Install dependencies
npm install
```

## Development
Start the development server:
```bash
npm run dev
```
Open <http://localhost:5173> in your browser.

## Build for Production
Create an optimized static bundle:
```bash
npm run build
```
The output is placed in the `dist/` folder. You can serve it with any static file server, e.g.:
```bash
npm install -g serve
serve -s dist
```
Or deploy the `dist/` directory to GitHub Pages, Netlify, Vercel, etc.

## Usage
1. Open the app in a browser.
2. Click **Select File** or drag a `.txt` script onto the upload area.
3. Use the **Controls** panel to:
   - Play/Pause (Spacebar also works)
   - Adjust scrolling speed, font size, and side margins
   - Switch between Light and Dark themes
4. Settings are automatically saved; reload the page to continue where you left off.

## License
MIT © 2025 Your Name
