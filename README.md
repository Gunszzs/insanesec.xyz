# Insanesec storefront (static site)

Static HTML/CSS/JS site for [insanesec.xyz](https://insanesec.xyz).

## Host on GitHub Pages

1. Push this repo to GitHub on the **`main`** branch.
2. In the repo go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions** (not “Deploy from a branch” / Jekyll).
4. Push to `main` or run the **Deploy static site to GitHub Pages** workflow manually.

The workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) uploads the static files as-is (no Jekyll). `.nojekyll` is included so GitHub does not treat the site as a Jekyll project.

### Custom domain

`CNAME` is set to **insanesec.xyz**. In **Settings → Pages → Custom domain**, enter the same host and configure DNS at your registrar:

- **A** records for `@` → GitHub Pages IPs (see [GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain))
- Or **CNAME** `www` → `YOUR_USERNAME.github.io`

### Preview URL (`username.github.io/repo-name`)

`site-base.js` adds a `<base href>` on `*.github.io` project URLs so CSS, scripts, and images load under `/repo-name/`. With a custom domain at the site root, base stays `/`.

## Local preview

```bash
python -m http.server 8765
```

Open http://localhost:8765/

## Repo layout

| Path | Purpose |
|------|---------|
| `index.html` | Page |
| `script.js`, `security.js`, `site-base.js` | Behaviour |
| `built.css`, `styles.css`, `redesign.css`, `polish.css` | Styles |
| `assets/` | Images and icons |

`vercel.json` and `_headers` are for other hosts only; they are excluded from the GitHub Pages artifact.