# BT MARKET

A simple website for selling Telegram channels. Built with plain HTML, CSS and JavaScript (shadcn-style design tokens).

## Features
- Side menu: Home, Pricing, Proof, FAQ, Contact
- Pricing cards with photo, side-scroll
- Customer proof messages (Tanglish, English, Hindi) with auto side-scroll
- Contact Me button with Telegram icon
- Admin login (edit plans, proofs, contact username and photos)

## Files
- `index.html` - page structure
- `style.css` - styles and theme colors
- `script.js` - data, admin panel and auto-scroll

## Admin login
Change `ADMIN_NAME` and `ADMIN_PASS` at the top of `script.js`.
The login runs in the browser only, so it is not real security. Admin edits are saved in that browser's localStorage only.

## Run locally
Open `index.html` in a browser.

## Deploy on GitHub Pages
1. Push these files to a GitHub repository.
2. Go to Settings > Pages.
3. Choose the `main` branch and the `/ (root)` folder, then Save.
