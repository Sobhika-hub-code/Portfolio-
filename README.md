# Sobhikadevi S — Responsive Portfolio

Personal portfolio with About, Skills, Projects, Experience, Education, Certifications, and Contact sections. Includes a moon-and-stars background, rotating developer titles, portrait, interactive cards, and resume download.

## Run locally

Install Node.js 22 or later and [Bun](https://bun.sh), then open a terminal in the extracted project folder:

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local address printed in the terminal. This is a React application, not an HTML file that can be opened by double-clicking.

## Commands

```sh
bun run test
bun run build
```

The build uses the included TanStack Start configuration and its Cloudflare deployment target. Deployment depends on the hosting platform; the ZIP is source code, not a prebuilt website.

## Content and assets

- Portfolio content is in `src/routes/index.tsx`.
- Colors and animation styles are in `src/styles.css`.
- Asset references are in `src/assets/*.asset.json`.
- The downloadable source ZIP includes the portrait, moon image, and resume in `public/assets`, with asset references changed to these local paths so no Lovable asset proxy is needed.
- GitHub project links currently lead to the GitHub profile; the Responsive Portfolio card links to this portfolio itself.

## Built with

React, TypeScript, TanStack Start, Tailwind CSS, and Lucide icons. No database or private API keys are required.
