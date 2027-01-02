# Portfolio

A personal portfolio website: ventures, services, a short bio and contact details.
Plain HTML, CSS and JavaScript, with no build step.

## Edit the text

All the words on the page are in `content.js`. Add or remove ventures and
services by adding or removing items in those lists. Leave a value empty (`""`
or `[]`) and the page hides that part, including its menu link.

## Run it

Open `index.html` in a browser. Or, to serve it locally:

```
cd portfolio
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `content.js`: all the site's text
- `index.html`: page structure
- `styles.css`: the design (colours and fonts are at the top)
- `main.js`: fills the page from `content.js`

## Publish online (GitHub Pages)

The workflow in `.github/workflows/pages.yml` publishes this folder every time
`portfolio/` changes on `main`. The site's address is
https://pritishbad0001.github.io/pritishbad0001/

One-time setup on GitHub:

1. **Settings → General → Default branch:** set it to `main`.
2. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
3. **Actions tab → Deploy portfolio to GitHub Pages → Run workflow** to publish
   the first time.
