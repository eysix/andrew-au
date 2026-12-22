# andrew-au

Andrew Au's portfolio site, laid out after tianhuiyang.me: a seal logo and a short menu
(experience · projects · about · contact) on every page.

- `index.html`: experience (work, leadership, education, skills). Each entry is one line,
  with the full resume bullets under a "more" toggle.
- `projects.html`: side projects.
- `about.html`: a short letter.

Plain HTML and CSS with no build step. The only JavaScript is `theme.js`, which powers the
light/dark toggle (it follows the system setting until a visitor picks one).

## Run locally

```sh
npx serve
```

Links between pages have no `.html` (`/about`, not `/about.html`), so use a server that
supports clean URLs. Opening the files directly breaks the menu links.

## Update content

- Words live in the three HTML files. The header and icon footer are repeated on each page.
- Colours and fonts are CSS variables at the top of `style.css`.

## Deploy

Hosted on GitHub Pages at https://andrewau.is-a.dev/ (Settings → Pages → Deploy from a
branch → `main`, `/ (root)`). Every push to `main` redeploys the site. The custom domain is
set by the `CNAME` file.

If the domain changes, update `CNAME`, `robots.txt`, `sitemap.xml`, and the canonical, `og:`
and JSON-LD URLs in the HTML files.
