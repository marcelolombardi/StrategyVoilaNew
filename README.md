# Strategy Voilà — static site

Static HTML/CSS version of strategyvoila.com, for GitHub Pages. Extracted from the
AIOPresence ASP.NET project (Pages/strategyvoila), with AIO Presence references and the
"Marketing and Visibility Automation" service removed.

## Structure

| URL | File |
|---|---|
| `/` | `index.html` — an exact copy of `es/index.html` (canonical → `/es/`), so crawlers and AI tools that open the bare domain get the full page. **Whenever you edit `es/index.html`, copy it over `index.html`.** |
| `/es/`, `/en/` | home |
| `/es/about/`, `/en/about/` | about |
| `/es/privacy/`, `/en/privacy/` | privacy policy |
| `/es/terms/`, `/en/terms/` | terms |
| `/es/gracias/`, `/en/thanks/` | form confirmation when JavaScript is off (noindex) |
| `404.html`, `en/404.html` | not found (Spanish; English for missing `/en/...` URLs) |
| `/about/`, `/contact/`, `/privacy-policy/` | old URLs from the previous site, redirect |

Also: `sitemap.xml`, `robots.txt`, `llms.txt`, `CNAME` (strategyvoila.com), `.nojekyll`.

## Before going live

1. **Contact form:** get a free access key at https://web3forms.com, then replace
   `YOUR_WEB3FORMS_ACCESS_KEY` in `es/index.html` and `en/index.html`.
2. **GitHub Pages:** push to a public repo, Settings → Pages → deploy from `main` / root.
   Custom domain: `strategyvoila.com`, then tick *Enforce HTTPS*.
3. **DNS:** A records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`; CNAME `www` → `<username>.github.io`.

## Optional: real 301 for `/`

GitHub Pages can't send 301s. If you'd rather have `/` redirect, add a Cloudflare Redirect Rule
(`https://strategyvoila.com/` → `https://strategyvoila.com/es/`, 301) and the copy in `index.html` simply stops being served.

## Cache busting

CSS and JS links carry `?v=<hash>`. If you edit `css/strategyvoila.css` or
`js/strategyvoila-nav.js`, change the `?v=` value in the HTML files so browsers fetch the new version.
