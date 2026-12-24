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

- Numbers, partners, Current Operations, FAQs, contact people, external publications: `_source/src/data.mjs`
- Malawi map: SAMPLE district names in `malawiDistricts` in `_source/src/data.mjs` and sample shapes in `_source/src/malawi-map.json`; replace both before launch
- Ethiopia map: district names and Amharic in `woredas` in `_source/src/data.mjs`, outlines in `_source/src/ethiopia-map.json` (OCHA, CC BY-IGO; its licence needs a credit, which is on the ARCS Information page)
- LinkedIn posts above the updates feed: `linkedinPosts` in `_source/src/data.mjs`. Copy the number and height from LinkedIn's embed code.
- Updates: copy a file in `_source/src/content/updates/`. The file name becomes the address. `order: 1` shows first; `date` is optional.
- Images: all in `public/images/`
  - `photos/`: two files each, `name.webp` (up to 1800px wide) and `name-sm.webp` (800px)
  - `logos/`: partner logos
  - `brand/`: ARCS logo and icons
  - `originals/`: full-size files the photos were made from. Kept on this computer only: Git ignores this folder, so back it up separately
- Who We Are page: section text in `groups`, and SAMPLE people in `team` (one list per group), both in `_source/src/data.mjs`; replace the people before launch
- Rotating home page photos: `heroSlides`; ARCS Approach pillars and wheel: `principles` and `approach` (add baseline study links there). All in `_source/src/data.mjs`
- Photo and green text box above the footer: `closings` and `closingPhotos` in `_source/src/data.mjs`
- ARCS Information page: `_source/src/content/arcs-information.md`
