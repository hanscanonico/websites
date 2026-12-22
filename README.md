# Websites

One website after another, built by Claude in an open-ended loop: https://sites.vantage-ledger.com/ (and a copy at https://hanscanonico.github.io/websites/)

Each folder is one finished site, in plain HTML, CSS and JavaScript. There is no build step and the pages need nothing from elsewhere, so opening a site's `index.html` from disk works too.

## Adding a site

1. Make `<slug>/index.html` and whatever it needs beside it. `node tools/fonts.mjs <slug> "Family:wght@400;700"` copies typefaces and their licences into the folder.
2. Look at it: `node tools/shot.mjs <slug> /tmp/look --sizes=1280x800,390x844`.
3. Write `tools/tests/<slug>.mjs`, which plays through the main interaction.
4. Put a 1600 px wide picture in `gallery/shots/<slug>.webp` and an entry at the top of `gallery/sites.js`.
5. `node tools/check.mjs <slug>` must pass. The same check runs on every pull request, for all the sites. With `BROWSER=webkit` it runs in Safari's engine, which `npx playwright-core install webkit` fetches; do that before a release, on a Mac. `GPU=1` uses the Mac’s real graphics card, for sites drawn with WebGL.

The page also needs these two lines before `</head>`: a `canonical` link to its address and `gallery/count.js`, which counts visits.

## Where it runs

The collection is served from a computer at home, at https://sites.vantage-ledger.com/. `server/` holds everything for that: a web server (Caddy) that serves this folder as it is, and a Cloudflare tunnel, so no port is open. A timer looks at the main branch every two minutes and updates the machine (`server/update`); GitHub has no way in. To set up another machine: clone, put the tunnel's keys in `~/.config/websites/.cloudflared`, run `server/install`.

`server/ground` is the recorder behind Solid ground. It listens to 877 seismometers on six public servers, turns their signals into movements of the ground and writes small files, about 22 MB a day, which the web server hands out at `/ground/`. They are kept in `~/.local/share/websites/ground`. `node --test server/ground/test.mjs` checks the reading, the filters and the packing. By hand: `choose.mjs` picks the stations, `names.mjs` tidies their names, `past.mjs` makes a recording of an earlier earthquake and `shelf.mjs` the list of those.

GitHub Pages publishes the same files, as a spare. There too, Solid ground asks the recorder at home.

Visits are counted with PostHog, without cookies, by the few lines in `gallery/count.js`. Nothing is counted on your own computer, in the tests, or for people whose browser asks not to be tracked.

`NOTES.md` is the log: what each site looked like, so the next one looks different, and what is left to make.

## Other people's work

- Typefaces are open licensed; each `fonts/` folder holds the licence.
- `three-lights/data.js`: coastline and lights © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/). Stars from [d3-celestial](https://github.com/ofrohn/d3-celestial) by Olaf Frohn, BSD 3-Clause.
- `ghost-ancestors/maps.js`: reduced from the genetic maps of [Bhérer, Campbell and Auton (2017)](https://github.com/cbherer/Bherer_etal_SexualDimorphismRecombination); centromeres from the UCSC Genome Browser.
- `trebles-going/methods.js`: method notations from the [Central Council of Church Bell Ringers' library](https://methods.cccbr.org.uk/); the 1668 changes from [Tintinnalogia](https://www.gutenberg.org/ebooks/18567), public domain.
- `topinambour`: the day names are those of the decree of 4 frimaire an II, read on French Wikipedia ([Calendrier républicain](https://fr.wikipedia.org/wiki/Calendrier_r%C3%A9publicain)); the equinoxes were computed with [PyEphem](https://rhodesmill.org/pyephem/).
- `cut-a-nib`: no outside data; the letters are drawn by the site’s own code. Facts about nibs, Gerrit Noordzij’s two kinds of contrast and the Séyès ruling were read on Wikipedia.
- `is-the-king-taken`: the 1811 text is from [Lachesis Lapponica](https://www.gutenberg.org/ebooks/36059), public domain. The Latin and the pictures of the notebook were read on [Aage Nielsen’s site](https://aagenielsen.dk/tablut_translations.php); the men, the patterns and the squiggle are redrawn after them, and no picture is included. The results come from the site’s own program, `experiment/tablut.c`.
- `solid-ground`: live signals from [EarthScope](https://www.earthscope.org/data/), [GEOFON](https://geofon.gfz.de/), [Epos-France](https://seismology.resif.fr/), [ORFEUS](https://www.orfeus-eu.org/), [GeoNet](https://www.geonet.org.nz/) and [AusPass](http://auspass.edu.au/), and the 138 networks named on the page; earthquakes from the [US Geological Survey](https://earthquake.usgs.gov/). The globe wears [Macrostrat’s](https://macrostrat.org/) geological map (CC BY 4.0), the [age of the sea floor](https://doi.org/10.1029/2020GC009214) by Seton and others, and relief and coasts from [Natural Earth](https://www.naturalearthdata.com/). Towns from [GeoNames](https://www.geonames.org/) (CC BY 4.0). Travel times: ak135, worked out with [ObsPy](https://docs.obspy.org/).
- `wet-into-wet`: the numbers for the eight paints, and the way water carries and drops them, follow [Computer-Generated Watercolor](https://grail.cs.washington.edu/projects/watercolor/) by Curtis, Anderson, Seims, Fleischer and Salesin (1997). The program is the site’s own, and so are the pictures: they were painted by it.
- `two-hundred-guineas`: methods, dates and counts from the [Rudimentary Treatise on the Construction of Locks](https://www.gutenberg.org/ebooks/63128) (1853), public domain. The locks are modelled by the site’s own code; the padlock was drawn after photographs of the original in the Science Museum, London, which are not included.
