# GymDeal 💪

AI-powered gym membership negotiator. Get a word-for-word script to negotiate a lower rate, plus cheaper alternatives near you.

---

## Setup (5 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
```bash
cp .env.example .env.local
```
Open `.env.local` and replace the placeholder:
```
ANTHROPIC_API_KEY=sk-ant-...your key here...
```
Get your key at: https://console.anthropic.com

### 3. Run locally
```bash
npm run dev
```
Open http://localhost:3000

---

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to vercel.com → "Add New Project" → import your repo
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Click Deploy

---

## Project structure

```
gymdeal/
├── src/
│   └── app/
│       ├── api/
│       │   └── analyze/
│       │       └── route.js   ← Backend: holds API key, calls Anthropic
│       ├── layout.js          ← Fonts and metadata
│       └── page.js            ← All the UI
├── .env.example               ← Copy to .env.local, add your key
├── .env.local                 ← Your secrets (never committed)
├── .gitignore
├── next.config.js
└── package.json
```
