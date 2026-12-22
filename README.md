# ARCS website

The finished site sits at the top level of this repository, so hPanel can serve it with no build step. Its source is in `_source/`, which `.htaccess` blocks from public view.

## Connect to hPanel
1. hPanel > Websites > Manage > Advanced > Git.
2. Add this repository, branch `main`, and leave the directory blank so it deploys to `public_html`. That folder must be empty first; back up anything in it.
3. Turn on SSL, then deploy. Turn on auto-deployment to publish on every push.

## Make changes
Edit files in `_source/src/`, not the generated pages, then run this from `_source/` and commit everything:

    npm run build

`npm run preview` builds and serves the site at http://localhost:4321.

- Numbers, partners, FAQs, contacts, external publications: `_source/src/data.mjs`
- Updates: copy a file in `_source/src/content/updates/`. The file name becomes the address. `order: 1` shows first; `date` is optional.
- Images: `_source/src/static/img/`, two files each: `name.webp` (up to 1800px wide) and `name-sm.webp` (800px)
- ARCS Information page: `_source/src/content/arcs-information.md`
