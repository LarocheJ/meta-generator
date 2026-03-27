# MetaGen — AI Meta Tag Generator

Generate SEO-optimized meta titles and descriptions from any URL using Claude AI.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setup

1. Get an Anthropic API key at [console.anthropic.com](https://console.anthropic.com)
2. Add it to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_key_here
   ```
3. Uncomment the Claude + cheerio code in `app/api/generate/route.ts`

## Project Structure

```
app/
├── page.tsx                  # Landing page
├── layout.tsx                # Root layout + metadata
├── globals.css               # Global styles + CSS variables
└── api/generate/route.ts     # API route: scrape → Claude → return meta tags

components/
└── UrlForm.tsx               # URL input form

lib/
└── claude.ts                 # Anthropic client (placeholder)
```

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Anthropic Claude API** (`claude-sonnet-4-6`) for meta generation
- **Cheerio** for server-side HTML scraping
