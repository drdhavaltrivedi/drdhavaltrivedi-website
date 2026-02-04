# Dr. Dhaval Trivedi – Portfolio Site

Personal site: **https://drdhavaltrivedi.netlify.app/**

Recovered from the live Netlify deploy so you can edit and redeploy.

## What’s in this repo

- **index.html** – Main page (hero, about, expertise, videos, contact, footer)
- **style.css** – All styles (dark/light theme, responsive, blog/article styles)
- **script.js** – Theme toggle, mobile menu, navbar scroll, background canvas

## Run locally

Open `index.html` in a browser, or use a simple server:

```bash
cd /home/brilworks/Desktop/dhaval/drdhavaltrivedi-website
python3 -m http.server 8080
# Then open http://localhost:8080
```

## Deploy to Netlify

1. **Drag & drop**  
   Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag this folder.

2. **Or connect Git**  
   Push this folder to GitHub/GitLab, then in Netlify: **Add new site → Import from Git** and choose the repo. Netlify will use the root and the existing `netlify.toml`.

## Optional next steps

- Add a **blog** folder and `blog/index.html` if you use the `/blog` link.
- Add **privacy-policy.html** if you use the Privacy Policy link.
- Point the canonical/OG URLs in `index.html` to your real domain if you use a custom domain.
