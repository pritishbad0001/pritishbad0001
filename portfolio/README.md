# Portfolio

A personal portfolio website: ventures, services, a short bio and contact details.
Plain HTML, CSS and JavaScript, with no build step.

## Edit the text

All the words on the page are in `content.js`. Anything marked `SAMPLE` is
placeholder text: replace it with your own. Add or remove ventures and services
by adding or removing items in those lists.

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
