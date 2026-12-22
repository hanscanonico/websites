# Websites

One website after another, built by Claude in an open-ended loop: https://hanscanonico.github.io/websites/

Each folder is one finished site, in plain HTML, CSS and JavaScript. There is no build step and nothing is loaded from elsewhere, so opening a site's `index.html` from disk works too.

## Adding a site

1. Make `<slug>/index.html` and whatever it needs beside it. `node tools/fonts.mjs <slug> "Family:wght@400;700"` copies typefaces and their licences into the folder.
2. Look at it: `node tools/shot.mjs <slug> /tmp/look --sizes=1280x800,390x844`.
3. Write `tools/tests/<slug>.mjs`, which plays through the main interaction.
4. Put a 1600 px wide picture in `gallery/shots/<slug>.webp` and an entry at the top of `gallery/sites.js`.
5. `node tools/check.mjs <slug>` must pass. The same check runs on every pull request, for all the sites. With `BROWSER=webkit` it runs in Safari's engine, which `npx playwright-core install webkit` fetches; do that before a release, on a Mac. `GPU=1` uses the Mac’s real graphics card, for sites drawn with WebGL.

`NOTES.md` is the log: what each site looked like, so the next one looks different, and what is left to make.

## Other people's work

- Typefaces are open licensed; each `fonts/` folder holds the licence.
- `three-lights/data.js`: coastline and lights © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/). Stars from [d3-celestial](https://github.com/ofrohn/d3-celestial) by Olaf Frohn, BSD 3-Clause.
- `ghost-ancestors/maps.js`: reduced from the genetic maps of [Bhérer, Campbell and Auton (2017)](https://github.com/cbherer/Bherer_etal_SexualDimorphismRecombination); centromeres from the UCSC Genome Browser.
- `trebles-going/methods.js`: method notations from the [Central Council of Church Bell Ringers' library](https://methods.cccbr.org.uk/); the 1668 changes from [Tintinnalogia](https://www.gutenberg.org/ebooks/18567), public domain.
- `topinambour`: the day names are those of the decree of 4 frimaire an II, read on French Wikipedia ([Calendrier républicain](https://fr.wikipedia.org/wiki/Calendrier_r%C3%A9publicain)); the equinoxes were computed with [PyEphem](https://rhodesmill.org/pyephem/).
- `cut-a-nib`: no outside data; the letters are drawn by the site’s own code. Facts about nibs, Gerrit Noordzij’s two kinds of contrast and the Séyès ruling were read on Wikipedia.
- `is-the-king-taken`: the 1811 text is from [Lachesis Lapponica](https://www.gutenberg.org/ebooks/36059), public domain. The Latin and the pictures of the notebook were read on [Aage Nielsen’s site](https://aagenielsen.dk/tablut_translations.php); the men, the patterns and the squiggle are redrawn after them, and no picture is included. The results come from the site’s own program, `experiment/tablut.c`.
- `wet-into-wet`: the numbers for the eight paints, and the way water carries and drops them, follow [Computer-Generated Watercolor](https://grail.cs.washington.edu/projects/watercolor/) by Curtis, Anderson, Seims, Fleischer and Salesin (1997). The program is the site’s own, and so are the pictures: they were painted by it.
- `two-hundred-guineas`: methods, dates and counts from the [Rudimentary Treatise on the Construction of Locks](https://www.gutenberg.org/ebooks/63128) (1853), public domain. The locks are modelled by the site’s own code; the padlock was drawn after photographs of the original in the Science Museum, London, which are not included.
