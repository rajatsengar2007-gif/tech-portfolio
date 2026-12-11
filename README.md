# Rajat Sengar’s tech portfolio

A personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Motion.

## Run it locally

1. Install Node.js 22 or later and open this repository in your terminal.
2. Run `npm ci` to install the dependencies.
3. Run `npm run dev`.
4. Open [http://localhost:3000](http://localhost:3000). Press Ctrl+C in the terminal to stop the server.

## Update personal details

Edit `data/portfolio.ts` to update your biography, skills, GitHub account, education, or learning journey. The site links to the verified GitHub profile.

- **Projects.** Update each placeholder entry with the project name, description, and repository URL. Place screenshots in `public/projects/` and set `screenshot` to an object with a path such as `/projects/my-project.webp` and descriptive alt text.
- **Résumé.** Place the PDF file in `public/`, set `resumePath` to its URL path, and set `resumeIsPlaceholder` to `false`.
- **Contact.** Update the public email address and LinkedIn URL in `data/portfolio.ts`. The form opens a prefilled draft through the browser’s configured email handler. Visitors can also copy their draft to the clipboard over HTTPS or localhost. The site does not store form submissions.
- **SEO.** Once you have a public site URL, enter it as `siteUrl` to enable a canonical URL. Titles and descriptions come from `data/portfolio.ts`.
- **Presentation.** Section markup lives in `app/page.tsx`, styles in `app/globals.css`, and shared interactions in `components/`.

## Verify a production build

Run these commands before sharing the site.

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

`npm start` serves the production build locally. The portfolio works without API keys.
