# Ephemeral Diary

A minimalist, meditative thought journal where ideas appear briefly and fade away. Type your fleeting thoughts and watch them dissolve gracefully after one second—nothing is saved, nothing is judged.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/loyaltys-projects-9efe512b/v0-ephemeral-diary-component)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/fVSeaXierU9)

## What is Ephemeral Diary?

Ephemeral Diary is a pressure-free digital space for temporary thoughts. It's designed for capturing momentary ideas, fleeting feelings, or quick reflections that don't need to be remembered. Type something, watch it appear in large, playful text, and let it dissolve after one second—purely ephemeral.

## Features

- **One-Second Display**: Your thoughts appear for exactly one second after you stop typing
- **Letter-by-Letter Animation**: Smooth, gradual disappearing effect as each letter fades out
- **Minimalist Design**: Clean, distraction-free interface with neutral colors
- **Dark & Light Modes**: Toggle between themes for comfortable viewing anytime
- **Fully Accessible**: ARIA labels and semantic HTML for screen readers
- **Mobile Friendly**: Responsive design that works beautifully on all devices
- **Privacy First**: Nothing is stored, saved, or synced—everything stays local

## How It Works

1. **Type** your thought in the textarea
2. **Wait** for 1 second after you stop typing
3. **Watch** your text appear in the display area in large, bold Baloo 2 font
4. **See it fade** with a smooth letter-by-letter disappearing animation
5. **Start again** with a clean slate

The beauty is in the impermanence—your thoughts exist briefly, then vanish completely.

## Technology

- **Next.js 16**: React framework with App Router
- **React 19**: Modern UI with hooks and animations
- **Framer Motion**: Smooth, declarative animations
- **Tailwind CSS v4**: Utility-first styling with semantic design tokens
- **TypeScript**: Type-safe code

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/ephemeral-diary.git

# Navigate to the project
cd ephemeral-diary

# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Visit `http://localhost:3000` in your browser.

### Build for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## Project Structure

\`\`\`
ephemeral-diary/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles & design tokens
├── components/
│   ├── ephemeral-diary.tsx # Main diary component
│   └── theme-provider.tsx  # Theme context provider
├── lib/
│   └── utils.ts            # Utility functions
├── package.json
└── tsconfig.json
\`\`\`

## Deployment

This project is deployed on Vercel and automatically synced from this repository.

**Live at:** https://vercel.com/loyaltys-projects-9efe512b/v0-ephemeral-diary-component

## Philosophy

Ephemeral Diary embraces the concept of impermanence. In a world obsessed with capturing and preserving every moment, this app celebrates the fleeting nature of thoughts. Not everything needs to be remembered. Sometimes, just expressing a thought is enough.

## License

MIT

## Built with v0

This project was created using [v0.app](https://v0.app) by Vercel. Continue building and modifying at: https://v0.app/chat/fVSeaXierU9
