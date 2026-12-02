# <p align="center">🎄 Advent of Code 2026 🎄</p>

### Solutions in TinyAPL

|  Day  |   A   |   B   | Solution Link |                                    Video Link                                     |
| :---: | :---: | :---: | :-------------: | :-----------------------------------------------: | 
|   1   |   ✅   |   ✅   |[ArrayBox.dev](https://arraybox.dev/#OuNv) | [Advent of Code 2026 in TinyAPL Day 1!](https://www.youtube.com/watch?v=BlNgUoj-T7o)  |

### Static site

An [ArrayBox](https://arraybox.dev/)-inspired solution viewer with TinyAPL syntax highlighting, a local APL font, copyable code, and links to the playground and walkthroughs. Plain HTML, CSS, and JavaScript; no build or dependencies.

For GitHub Pages, select **Deploy from a branch**, then **main** and **/ (root)** in the repository's **Settings → Pages**. The site uses relative asset paths and includes `.nojekyll`.

To preview locally, run `python -m http.server 8000` from this directory, then open <http://localhost:8000>.

To add a solution, duplicate the `<article class="solution">` in `index.html`, then update its day, unique IDs, completion status, date, code, and links. Put plain TinyAPL inside `<code class="tinyapl">`; `site.js` highlights it automatically. Escape HTML-sensitive characters as `&lt;`, `&gt;`, and `&amp;`. The code remains readable without JavaScript.

Asset sources and licenses are listed in [assets/README.md](assets/README.md).
