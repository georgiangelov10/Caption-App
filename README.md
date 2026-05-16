# AI Caption Studio

A simple Next.js web app that generates social media captions using the OpenAI API.

## Features

- Caption generator for Instagram, TikTok, Facebook and LinkedIn
- Tone selector
- Language selector: English / Bulgarian
- Optional hashtags
- Secure API key usage through environment variables
- Ready for Vercel deployment

## Tech stack

- Next.js
- React
- OpenAI JavaScript SDK
- Vercel

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env.local
```

3. Open `.env.local` and add your real OpenAI API key:

```env
OPENAI_API_KEY=your_real_key_here
OPENAI_MODEL=gpt-5.5
```

You can change `OPENAI_MODEL` to another model if needed.

4. Run the app locally:

```bash
npm run dev
```

5. Open:

```text
http://localhost:3000
```

## Deploy to Vercel

### Option 1: GitHub + Vercel Dashboard

1. Upload this project to a GitHub repository.
2. Go to Vercel and import the repository.
3. Add these Environment Variables in the Vercel project settings:

```env
OPENAI_API_KEY=your_real_key_here
OPENAI_MODEL=gpt-5.5
```

4. Deploy the project.

### Option 2: Vercel CLI

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel --prod
```

3. Add the environment variables in the Vercel dashboard and redeploy.

## Important security note

Never put your OpenAI API key directly in frontend code. This app keeps the key server-side in `app/api/generate/route.js`.
# Caption-App
