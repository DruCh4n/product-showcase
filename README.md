# Arusta: digital studio website

Marketing website for Arusta, a studio selling websites, web apps, dashboards and business systems.
Bilingual (English / Bahasa Indonesia, picked from the visitor's browser with an EN/ID switch), mobile-first,
and the contact form opens WhatsApp with the customer's request already written.

## Edit your business details

Everything you'll want to change first is in [`src/config.ts`](src/config.ts):

- `whatsapp`: your number in international format, e.g. `6281234567890`. Until it's set, the form shows a "contact details are being set up" message.
- `email`, `instagram`: optional, shown in the contact section.
- `prices`: the "from" price of the Starter, Business and Custom packages.

All texts (services, packages, FAQ, process) are in [`src/content.ts`](src/content.ts), with `en` and `id` versions side by side.
Portfolio projects are the `works` list in the same file; put screenshots in `public/`.

## Run and publish

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # static files in dist/
```

Every push to `main` builds the site and publishes it to the `gh-pages` branch
(`.github/workflows/deploy.yml`). In GitHub → Settings → Pages, choose **Deploy from a branch → gh-pages → / (root)**.
GitHub Pages on a free account needs the repository to be public.
