# JINX!

A magical party word game for wizard frogs. Think of a word in secret, reveal it at the same time as your teammate, and keep linking words until your minds meet.

## Match music

The song that plays during matches is `public/music/match.mp3`. To change it, replace that file with another song of the same name (an .mp3 works best). It loops for the whole match and fades out at the end. Players can turn it off, or change its volume, in Settings.

## Moving things on the match screen

While `npm run dev` is running, open http://localhost:3000/dev/match-layout. It shows a frozen match with a labelled outline around every part you can move (timer, team bars, word boxes, frogs, name tags...).

- Drag a part with the mouse, or click it and use the arrow keys (hold Shift to move 10 pixels at a time).
- To move several parts together, Shift-click or Ctrl-click each one to pick it, then drag any picked part (or use the arrow keys). Escape un-picks them all.
- The toolbar at the bottom shows the selected part's X / Y (positive X = right, positive Y = down). "All parts" lists every part; "Reset all" puts everything back.
- Press **SAVE LAYOUT**. It writes `app/lib/match-layout.json`, and every real match uses it. The moves only apply on wide windows (1340 pixels or more), so nothing goes off screen on phones, tablets and small laptops. Phones have their own layout in `app/phone.css`.

This page (and its save button) only works while developing. In the finished game it is "page not found".

## Before release

- In `app/lib/config.ts`, set `BOT_CARDS_FOR_TESTING = false`. Then only real players' pictures can be tapped (profile card, add friend, block); computer frogs' pictures are just pictures.

## Checking the game

- `npm test` runs engine regressions: tournaments, reconnects, secret words, replay, moderation, autocorrection, and save recovery. It does not change your browser save or write learned answers.
- `npm run lint` checks code quality; `npm run build` checks the production build and TypeScript.
- With a local server running, `npm run test:smoke -- http://localhost:3000` checks page and artwork URLs, invalid API input, and a two-player Jinx through the actual HTTP endpoint. It creates disposable test rooms.
- For responsive testing, use `npm run build` and `npm start` to measure the built game. Development mode compiles newly visited pages and API routes on demand, so the first visit can take longer.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
