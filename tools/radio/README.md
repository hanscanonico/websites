# What the radio of Any year now carries

Until 24 December 2026 a small computer listened to 3,000 radio stations for this page: it asked each of them every few minutes what it was playing, looked the song up in a catalogue made from the [MusicBrainz database](https://musicbrainz.org/doc/MusicBrainz_Database/Download), and wrote both down. That diary, 1.2 million lines from 28 hours on 23 and 24 December, is what the files of the page are made of. It is not in this repository. The code that kept it is in the history, in `server/radio` up to commit bb43d85.

- `stations.tsv`: the 3,000 stations, chosen from [Radio Browser](https://www.radio-browser.info/) and [laut.fm](https://laut.fm). The last column says whether a page may ask them itself.
- `make.mjs`: turns the diary into `any-year-now/years.js`, `stations.js` and `evening.js`. `DIARY=<folder> node --max-old-space-size=4000 tools/radio/make.mjs`; with `SHOW=1` it lists titles that lead to a wrong year.
- `table.mjs`: the format of the table in `years.js`. A song is 36 bits of the hash of its artist and title, and a year; `any-year-now/songs.js` reads it.
- `air.mjs`: what was on the air at a moment, how old the songs of each country are, and which artists are hardly ever off the air.
- `test.mjs`: `node --test tools/radio/test.mjs`.

Learnt from the first day alone, the table knew 70 percent of the dated songs of the second. Of all titles that 420 stations gave on 24 December at one in the afternoon, it knew 49 percent; the rest were news, names of programmes and songs it had never heard.
