# CSDS Junior Junction

A responsive Angular website for CSDS Junior Junction. The site includes a playful home page, school information, programs, facilities, photo gallery, events, admissions enquiry, contact options and a custom not-found page.

## Requirements

- Node.js 20.19+ (or a version supported by the installed Angular CLI)
- npm

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`. The development server reloads when application files change.

## Edit school details and content

- Update contact information, schedules and social links in `src/assets/data/site-config.json`.
- Update home page text, programs, counters, FAQs and testimonials in `src/assets/data/home-content.json`.
- Update About, Programs, Facilities, Gallery, Events, Admissions and Contact content in `src/assets/data/school-pages.json`.
- Add school photos under `public/assets`; data entries refer to those files by name. `logo-mark.png` is the tagline-free flower-and-CSDS mark used by the site and favicon; the original logo files are retained as source images.
- The family photo in the home-page “Why parents choose us” section is by The Amrit Dev on [Pexels](https://www.pexels.com/photo/charming-outdoor-family-photoshoot-with-child-36045989/) and is credited beside the image.

Some copy, event dates, metrics, staff details and facility descriptions are draft placeholders marked with TODO notes. Confirm them with the school before publishing. The school address, phone, YouTube channel and school video are configured; an email address has not been provided.

The admissions form currently returns a local demo reference only and does not transmit or persist personal information. Connect it to an approved secure admissions service before collecting real enquiries. The contact form prepares a WhatsApp message; the visitor must review and send it.

## Build and test

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

The production output is written to `dist/csds-junior-junction/browser`.

## Deployment

Build the project and publish the contents of `dist/csds-junior-junction/browser`. Configure the host to serve `index.html` for unknown paths so Angular Router routes work on refresh.

- **Netlify:** publish directory `dist/csds-junior-junction/browser`; add a `/* /index.html 200` rewrite in `_redirects`.
- **Vercel:** deploy the browser output and configure a rewrite from `/(.*)` to `/index.html`.
- **Firebase Hosting:** set the hosting public directory to the browser output and add a rewrite of `**` to `/index.html`.
- **cPanel / Apache:** upload the browser output and configure `.htaccess` to route non-file requests to `index.html`.

Verify the domain in Google Search Console, submit `https://www.csdsjuniorjunction.org/sitemap.xml`, claim and complete the Google Business Profile, confirm all TODO content, and configure a production backend for admissions.
