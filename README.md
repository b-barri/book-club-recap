# 📚 Book Club Recap Machine

Transform your book club discussion notes into beautiful, shareable Gamma documents with AI-generated visuals, key quotes, and discussion highlights.

## Features

- 🎨 Beautiful, bookish design with customizable vibes
- 📖 5-8 card Gamma documents with structured sections
- 🤖 AI-powered content organization and image generation
- 🚀 One-click deployment to Vercel
- 📱 Mobile-responsive interface
- 🌙 Dark mode support

## Quick Start

### Prerequisites

- Node.js 18+ installed
- A Gamma account with API access (Pro, Ultra, Teams, or Business plan)
- Gamma API key from [gamma.app/settings](https://gamma.app/settings)

### Installation

1. Clone the repository:
```bash
cd book-club-recap
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Add your Gamma API key to `.env.local`:
```env
GAMMA_API_KEY=your_actual_api_key_here
GAMMA_API_URL=https://api.gamma.app/api/v1/generate
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter your book title and author
2. Paste your discussion notes (themes, quotes, opinions, highlights)
3. Optionally add club name, meeting date, and select a vibe
4. Click "Generate Book Club Recap"
5. Share the generated Gamma document link!

## Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/book-club-recap)

1. Click the deploy button above (or manually create a new project on Vercel)
2. Connect your GitHub account
3. Add your `GAMMA_API_KEY` as an environment variable in Vercel settings
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **API**: Gamma Generate API
- **Deployment**: Vercel
- **Code Review**: CodeRabbit AI

## API Limits

- 50 generations per hour (Gamma API limit)
- ~15-24 credits per recap (5-8 cards @ 3 credits/card)
- Requires Gamma Pro/Ultra/Teams/Business subscription

## Project Structure

```
book-club-recap/
├── app/
│   ├── api/generate/     # API route for document generation
│   ├── page.tsx          # Main UI form
│   └── layout.tsx        # Root layout
├── lib/
│   ├── gamma.ts          # Gamma API client
│   └── prompt-builder.ts # Book club prompt engineering
├── .env.local            # Environment variables (gitignored)
├── .env.example          # Example environment file
└── .coderabbit.yaml      # CodeRabbit configuration
```

## Contributing

Contributions welcome! This project uses CodeRabbit for AI-powered code reviews on all pull requests.

## License

MIT

## Support

For issues with:
- **The app**: Open an issue on GitHub
- **Gamma API**: Visit [developers.gamma.app](https://developers.gamma.app)
