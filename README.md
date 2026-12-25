# TorahDose

Static [Astro](https://astro.build) version of torahdose.co.uk, built from the WordPress export of 25 December 2026.

## Develop

Needs Node 24.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # outputs dist/

## Put it on GitHub

Create an empty repository on github.com, then in this folder:

    git init -b main
    git add .
    git commit -m "TorahDose Astro site"
    git remote add origin https://github.com/YOUR-NAME/torahdose.git
    git push -u origin main

## Deploy on Cloudflare (Workers)

Workers & Pages, create a Worker from this Git repository, named `torahdose`
(it must match `wrangler.jsonc`). Build command `npm run build`, deploy command
`npx wrangler deploy`, variable `NODE_VERSION=24`. Then add `torahdose.co.uk`
under the Worker's Domains settings.

## Images and PDFs

They are in `public/wp-content/uploads`, at the same web addresses WordPress used.
To add more, copy them there. Cloudflare Pages does not accept files over 25 MiB.

## Add a post

Create `src/content/posts/my-post-address.md`:

    ---
    title: "My post"
    date: 2026-12-25T09:00:00
    category: miketz
    ---

    <p class="he" lang="he" dir="rtl">Hebrew text</p>

    English text.

Categories are in `src/data/categories.json`.

## Not carried over

- Drafts, pending and trashed pages (including the Halachot Learning class pages).
- The WordPress contact form (replaced by an email link).
- The automatic "Latest on YouTube" feed (the featured video is kept).
- Comments, logins and the old theme's design.
