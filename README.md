# Tukar.io - Secure Client-Side Image Converter

![Tukar.io Logo](public/logo.svg)

## Overview
Tukar.io is a modern, single-page application (SPA) focused on **secure, client-side** image conversion. It allows users to convert images (JPG, PNG, WEBP) to PDF and other formats directly in their browser without uploading files to any external server.

## Features
- **100% Client-Side Processing**: No servers involved; all conversions happen locally on the user's device for maximum privacy and speed.
- **Image to PDF**: Create high-quality PDFs from your images.
- **Format Conversion**: Convert between JPG, PNG, and WEBP formats.
- **PWA Ready**: Can be installed as a Progressive Web App on mobile and desktop.
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion for a smooth, animated experience.
- **Dark Mode Support**: Automatically adapts to system preferences.

## Technology Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

## Local Development

To run the project locally:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Deployment

This project is configured for **Static Export** (`output: 'export'`), meaning it generates pure HTML/CSS/JS files that can be hosted anywhere.

### 1. Build the Project
Run the build command to generate the production artifacts:
```bash
npm run build
```
This will create an `out/` directory containing the static files.

### 2. Deploy to Vercel (Recommended)
The easiest way to deploy is using [Vercel](https://vercel.com).
1.  Push your code to GitHub.
2.  Import the repo into Vercel.
3.  Vercel will detect it as a Next.js project and deploy automatically.

### 3. Deploy to Netlify / GitHub Pages / Static Hosting
Since this is a static export, you can deploy the contents of the `out/` folder to any static file host.
- **Netlify**: Drag and drop the `out` folder onto the Netlify dashboard.
- **GitHub Pages**: Push the contents of `out` to a `gh-pages` branch.
- **Apache/Nginx**: Upload the contents of `out` to your web server's root directory.

## License
MIT License - Free for personal and commercial use.
