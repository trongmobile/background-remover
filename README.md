# Background Remover

A free, AI-powered web application for removing image backgrounds. Built with React, TypeScript, and Tailwind CSS. All processing happens in your browser - no server uploads required.

## Features

- ✅ **Free**: Completely free, no paid tiers or subscriptions
- ✅ **Fast**: AI-powered background removal in seconds
- ✅ **Private**: All processing happens in your browser, no data uploads to servers
- ✅ **Easy**: Simple drag-and-drop interface
- ✅ **Mobile-friendly**: Works on desktop and mobile devices
- ✅ **Responsive**: Beautiful UI that adapts to all screen sizes

## Supported Formats

**Input**: JPG, JPEG, PNG, WEBP (up to 3MB)
**Output**: PNG with transparent background

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/background-remover.git
cd background-remover
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages.

1. Push changes to the `main` branch
2. GitHub Actions will automatically build and deploy to GitHub Pages
3. Your site will be available at `https://<username>.github.io/background-remover/`

**Setup Instructions:**

1. Go to your repository settings
2. Under "Code and automation" → "Pages"
3. Set "Source" to "Deploy from a branch"
4. Select "gh-pages" branch and "/root" folder
5. Click "Save"

The `deploy.yml` workflow will handle building and pushing to the `gh-pages` branch automatically.

## Project Structure

```
src/
├── components/           # React components
│   ├── UploadZone.tsx
│   ├── ImagePreview.tsx
│   ├── RemoveButton.tsx
│   ├── DownloadButton.tsx
│   ├── LoadingOverlay.tsx
│   └── ErrorMessage.tsx
├── hooks/               # Custom React hooks
│   └── useBackgroundRemoval.ts
├── services/            # Business logic
│   └── backgroundRemoval.ts
├── utils/              # Utility functions
│   ├── imageResizer.ts
│   └── fileDownloader.ts
├── App.tsx             # Main App component
├── App.css             # Global styles
└── main.tsx            # Entry point
```

## Technology Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript (strict mode)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **AI/ML**: @imgly/background-removal (WASM-based)
- **Deployment**: GitHub Pages

## How It Works

1. **Upload**: Select or drag-drop an image onto the upload area
2. **Process**: Click "Remove Background" to process the image
3. **Preview**: View the original and result side-by-side
4. **Download**: Download the result as a PNG file with transparent background

The background removal uses a machine learning model that runs entirely in your browser. The model is downloaded once and cached for subsequent uses.

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires WebAssembly (WASM) support.

## Performance

- Images are automatically resized to max 1920x1920 pixels
- Large files (>3MB) are optimized before processing
- Model loading is lazy - loaded only on first use
- All processing happens in-memory on the client

## Security & Privacy

- ✅ No data is sent to any server
- ✅ No cookies or tracking
- ✅ No analytics
- ✅ All processing happens entirely in your browser
- ✅ Images are never stored or cached permanently

## Troubleshooting

### Model Loading Takes Too Long

The model file is approximately 200MB and downloads on first use. This is normal and only happens once per browser.

### "Browser not supported" Error

Your browser doesn't support WebAssembly. Please use a modern browser (Chrome, Firefox, Safari, or Edge).

### Image Processing Fails

- Ensure the image format is supported (JPG, PNG, WEBP)
- Check that the image file is not corrupted
- Try with a smaller image file

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Background removal powered by [@imgly/background-removal](https://www.npmjs.com/package/@imgly/background-removal)
- UI built with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Heroicons](https://heroicons.com/)

## Author

Created with ❤️ for the web community.

---

**Have questions or found a bug?** Please open an issue on GitHub!
