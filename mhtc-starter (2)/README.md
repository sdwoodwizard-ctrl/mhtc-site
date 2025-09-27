# MHTC Starter (Lovable → Windsurf → HIPAA-capable hosting)

Next.js 14 + TypeScript + Tailwind with a San Diego beach + gym palette:
- Marketing pages, protected `/patient`, Healthie embed, /consult, legal pages, MDX blog.
- **Palette tokens:** mhtc.ink, mhtc.deep, mhtc.sand, mhtc.foam, mhtc.sun.

## Quick start
pnpm i
cp .env.example .env.local
pnpm dev

## Deploy
Import the repo into Vercel HIPAA / Netlify HIPAA / Aptible / AWS (with BAAs as needed).


**Brand mapping:** Using `mhtc.deep` as Dark Blue (from your brand doc), until you provide the exact hex from the PDF.

## Palette (current mapping)
- mhtc.deep (Dark Blue): #0A2540
- mhtc.ink (Charcoal): #0F172A
- mhtc.sand (Warm Sand): #E9E4DB
- mhtc.foam (Soft Teal): #5EEAD4
- mhtc.sun  (Golden): #F5C26B

> Share exact hex codes from your brand PDF and I’ll swap them into `tailwind.config.ts`.
