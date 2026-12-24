# How the river data is made

`au-fil-de-leau/service/rivers.bin.gz` holds every river of mainland France that has at least 3 km of water above it, joined into one network with a single way down to the sea from every point, and `au-fil-de-leau/carte.js` holds the map drawn on the page. Neither is written by hand: these steps make both. It takes about two minutes once everything is downloaded; the first time the heights, the maps and the monuments are asked for piece by piece, which takes much longer.

Put the downloads in a folder of your own and point to it: `export SOURCES=/path/to/sources`. Nothing in it belongs in the repository.

| Folder | What to fetch |
|---|---|
| `topage/` | `CoursEau_FXX-shp.zip`, `PlanEau_FXX-shp.zip` and `LimiteTerreEau_FXX-shp.zip`, unpacked, from [BD Topage 2026](https://services.sandre.eaufrance.fr/telechargement/geo/ETH/BDTopage/2026/) |
| `hydrorivers/` | [HydroRIVERS, Europe](https://data.hydrosheds.org/file/HydroRIVERS/HydroRIVERS_v10_eu_shp.zip), unpacked |
| `hubeau/`, `ign/`, `abroad/`, `places/` | filled by the steps themselves, from open services |

Then, in this folder, with Node 24:

1. `node gauges.mjs` fetches the register of gauging sites and ten years of monthly flows from [Hub’Eau](https://hubeau.eaufrance.fr/).
2. `node --max-old-space-size=4500 network.mjs` joins the lines into a network. `check.mjs` prints the way down the great rivers, to compare with a map.
3. `node --max-old-space-size=4500 pieces.mjs` puts the gauges on it and works out the land each piece drains, its mean flow, its height and slope, and whether it crosses a lake.
4. `node --max-old-space-size=4500 banks.mjs` reads the land cover and the shape of the valley on both sides, and `node --max-old-space-size=4500 places.mjs` the towns, bridges and monuments a boat passes.
5. `node --max-old-space-size=4500 pack.mjs` gathers everything into one file, then reads it back and compares.
6. `node map.mjs` draws the map of the page.

## How good is it?

- `node hide.mjs readings.json` hides each gauge in turn and works out its river from the others alone. On 22 December 2026, with 2,013 gauges: the land drained is within 25 % for 81 % of them, the mean flow for 62 %, that day’s flow for 41 % and within a factor of two for 79 %. The speed of the water, which is what moves the boats, is within 25 % for 83 %.
- `node rhine.mjs` times a boat down the Rhine at its mean flow, next to the pesticides that a fire near Basel washed into the river in November 1986. They took 5.3 days to Mainz, 6.6 to Bad Honnef and 8.3 to Lobith; the boat takes 4.6, 6.5 and 9.2.

The speed follows H. E. Jobson, [Prediction of traveltime and longitudinal dispersion in rivers and streams](https://pubs.usgs.gov/publication/wri964013), US Geological Survey, 1996.
