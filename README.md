# M.A Structures — website

React + Vite site with 5 pages: Home, About, Gallery, Careers, Contact.

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build in dist/
```

Requires Node 18+.

## Structure

```
src/
  main.jsx, App.jsx          routing (react-router-dom)
  styles/global.css          brand colours (CSS variables) + base styles
  utils/enquiry.js           WhatsApp number used by the estimate forms
  pages/<Page>/<Page>.jsx    page component
  pages/<Page>/style.module.css   that page's styles (CSS Modules)
public/images/               project photos (compressed for web)
```

CSS classes are written in kebab-case in the `.module.css` files and used as
camelCase in JSX (`styles.btnPrimary`) — set in `vite.config.js`.
Mobile layout lives at the bottom of each `style.module.css` (`@media (max-width:860px)`).

## What works

- Project videos play in a pop-up player on the Home page (YouTube embed).
- Site photos open in a full-screen viewer; Esc or ✕ closes.
- Gallery filter chips (All / Villas / Duplexes / Interiors).
- "Request free estimate" (Home + Contact) opens WhatsApp with the filled-in details.
- Careers "Apply" opens an email with the role in the subject.
- About page step animations and count-up numbers.

## Before going live — replace placeholders

- `hello@yourbrand.com` and `+91 00000 00000` (footers, Contact page, Careers apply link)
- Instagram / Facebook links and handles + follower counts (Home, "Follow our work")
- Map placeholder on the Contact page
- WhatsApp number in `src/utils/enquiry.js` and the "Chat on WhatsApp" link on Home

## Hosting

Any static host works (Netlify, Vercel, Hostinger, cPanel). Upload the `dist/` folder.
The site uses clean URLs (`/about`), so the host must send all routes to `index.html`:
`public/_redirects` (Netlify) and `vercel.json` (Vercel) are included. On Apache/cPanel add an
`.htaccess` rewrite to `index.html`.
