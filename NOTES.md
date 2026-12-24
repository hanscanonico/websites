# Loop log

The brief: keep making websites, on any topic, with whatever it takes, until told to stop.

## How one round goes

1. Pick from the backlog, or something better. It must differ from the last few in subject, form, look and mechanic.
2. Check the facts that carry the site before writing copy. Read the source itself; popular versions are often wrong.
3. Work on a branch in its own worktree. Build in `<slug>/`: static, self-contained, works from `file://` (classic scripts, no fetch, no modules), own fonts.
4. Look at pictures at 1280, 720 and 390 wide, fix what is weak, and look again.
5. Check any number the page claims by running it (simulation, reference library). Run the site's test in Safari's engine too (see README).
6. Test, picture, gallery entry (see README), then a pull request, merged once the check is green.
7. Log it here.

## Made

| Site | Look (do not repeat soon) | Type | Mechanic |
|---|---|---|---|
| three-lights | sea chart paper, land buff, magenta, night blue; split screen chart + horizon | Alegreya + Alegreya Sans | canvas horizon you turn, SVG-free canvas chart, web audio sequencer |
| ghost-ancestors | pink ground, cobalt / sea green / vermilion / wine; big sentence with the control inside it, disc fraying into the page | Familjen Grotesk | canvas fan chart, karyotype, dripping descent chart; seeded meiosis simulation |
| topinambour (French) | white glazed tile wall, cobalt, manganese violet, Nevers blue section; the whole page sits on one tile module | Jacques Francois | 366 drawings by a brush engine on canvas, painted stroke by stroke; birthday typed on tiles; calendar maths from computed equinoxes; faience plate as a decimal clock |
| trebles-going | English lithograph: chalk blue belfry, distemper yellow room, ink beam, crayon grain, red last section; white paper pinned on the wall | Besley (Clarendon) | rhythm game on the audio clock, synthesised bells, pendulum maths for the swing, braid puzzle, nested blocks |
| cut-a-nib | French exercise book seen very close: Séyès ruling, violet ink, red margin and pen holder, mint blotter with the controls, violet back cover | Andika, and headings in the visitor’s own font | sliders shape a nib; strokes become outlines, then a real TrueType file written byte by byte; the pen writes on canvas |
| two-hundred-guineas | brushed brass plates held by screws, blue-black ink engraved with a light edge, one dark section; a sticky lock beside its story | Rozha One + Work Sans | WebGL 2 from nothing (extruded and turned metal, soft shadow on the page); five locks opened by feel: the stiff part has the strain; real keys that show how each lock is meant to work |
| is-the-king-taken | Scandinavian textile: moss green, twinflower pink, lichen, lingon red, cloudberry; flat two-tone men with shadows that turn with the sun; hero split between a question and a board running off the edge | Grenze Gotisch + Grenze | board game with its own learned program (C for the experiment, the same integers in JavaScript, in a worker); time of day passes with every move; 32,000 games as rows of tiny men; board and men to print |
| wet-into-wet | white watercolour paper with a real grain; every colour on the page is paint, everything you press is drawn in blue-black ink outline; indigo wash as the last section | Sansita Swashed + Laila | WebGL 2 water simulation you paint on (mix, lean, dry, lift, mask); six pictures that paint themselves; a chart of eight paints over each other |
| solid-ground | the official colours of the geological ages on a pale grey ground, pins and lines in black and white, one yellow for everything you press; the page is a stack of rock layers whose edges are real seismograms; the title’s letters stand on eleven stations | Geologica (its sharpness axis follows the shaking) | live, without a server: the page itself listens to 441 seismometers (DataLink over a WebSocket); WebGL 2 globe with pins; replay of ten great earthquakes and, out of EarthScope's archive, of the strongest of any day since 1996; when the waves passed under your town; record section |
| au-fil-de-leau (French) | a tunnel book: flat cut paper, one plane behind the other, in a card frame on egg-yolk yellow; sections in pink, sea blue and leaf green with torn or scalloped edges; buttons cut slightly askew; a candle in the boat at night | Londrina Solid + Overlock | a worker in the page knows every river of France and moves paper boats down them at the speed of today’s water, for days (until 24 December 2026 a service did it); a sheet you draw on and fold in nine steps; valley drawn from the real land cover, towns, bridges, Sun, stars and weather; a logbook folded like a concertina; map coloured by today’s flow |
| any-year-now | ten radios, one per decade, modelled and rendered in Blender with the title as an object on the wall; dial, knobs and keys always in the same places, and the page takes the wall colour and the numerals of the decade | Radio Canada, with digits from Limelight, Oleo Script, Yesteryear, Outfit, Shrikhand, Michroma, Baloo 2, Comfortaa, Chango | a live radio tuned by the year of the song; the page itself asks the stations what they play and looks the year up in a table of 330,000 songs (until 24 December 2026 a service did it, with a catalogue of first releases from MusicBrainz); canvas dial, two players that fade into each other, bricks that fall |
| the-sky-that-day | the grey card of a photographer (18% grey) with white keys and the black metal rings of a lens; a living sky fills the top, the title is written in it with smoke; every print on the paper of its decade; no colour outside the pictures | National Park | WebGL 2 camera for any place and hour since 1940: light scattered in real air, clouds from the weather records, Sun, Moon, planets, stars, eclipses, northern lights, volcanic dust; hills and houses worked out in a worker; prints of eight decades, words written by a plane, one day of the year as a film, 282 dots against people who looked up |

Gallery page: Host Grotesk, one full-width band per site in that site's colours.

## Lessons

- `fit()` canvases: never run the resize callback during construction.
- Contact sheets with ImageMagick `montage` are the cheapest way to look at many states.
- Overpass: the main server refuses plain curl user agents; send a descriptive one.
- WebSearch summaries can be right where the page itself is unreachable: try web.archive.org before giving up on a source.

- Work out a claim with a separate program before the page repeats it, and compare with a published formula.
- When a mark has to be drawn bigger than the truth to be seen, say so beside it, not in the footer.
- Tests on a phone-sized screen need targets a finger could hit.
- Hundreds of drawings by code: measure what each one really covers on an oversize canvas, then frame it. That fixed eighty cropped or tiny ones at once.
- Shapes painted over each other must turn the same way, or their overlap becomes a hole.
- In CSS grid, `grid-row: span 2` puts the span on the start side, so a script that sets `grid-row-end` is ignored. Write `auto / span 2`.
- An unpainted canvas is already 300 by 150. Never test "is it painted" by width alone.
- Long tables go from the computing script to the file, never by hand.
- Wikipedia's API wants one request at a time and few of them: twenty titles per request, and wait when it says so.
- The Mac may be busy with other sessions: one page at a time, `nice`, and split long simulations.
- `gh pr merge --squash` signs the public commit with the account's private address, and GitHub refuses the no-reply one in `--author-email`. So squash on the branch, let the check pass, then `git push origin <branch>:main` (a fast-forward): the author stays as committed and the pull request is marked merged. Look at the author on GitHub afterwards.
- Rhythm games: judge the press against what is being heard (`getOutputTimestamp`), not against what is being scheduled.
- iPhones mute web audio when the phone is on silent unless `navigator.audioSession.type` is `'playback'`. Set it when the person presses play.
- When two good sources disagree on a date or a "first", say what both support or leave it out.
- After changing how a panel is laid out, look at the widest size again: scripts that read its position may now read zero.
- Anything with sliders gets a stress test with random and extreme settings. 144 random fonts found a serif running to infinity at 90°, which no preset showed.
- Check generated files with tools that did not make them (for fonts: fontTools, HarfBuzz, the browser and macOS CoreText).
- Text on ruled paper: measure where the baseline falls (a zero-height inline-block), move the ruling to it, and keep every block a whole number of lines.
- The scripts of a site share one global scope: look for a top-level name declared in two files. macOS `sed` has no `\b`; use `perl -pi -e`.
- Pixel checks in tests go through a scratch canvas made with `willReadFrequently`, or the browser warns and the gate fails.
- Shapes made by code: compare the area of the triangles with the area of the outline. That found 282 badly filled faces, most of which I had not seen.
- Without a graphics card one WebGL frame can take a second. Draw a rougher picture while things move and a fine one at rest, and give the tests a quick mode.
- Put the line that says what just happened, and the buttons, under the thing being touched. In the text column nobody sees them.
- A simulation can pass while the page is no fun: 400 of 400 locks opened by feel, but by keyboard one slide took over thirty presses. Play it through with real input.
- Anything dragged needs `user-select: none`. Without it, on Windows and Linux, the second drag picks up the invisible selection the first one made. On a Mac, hold the button for half a second before moving to see it.
- When a test fails, make it say what the page shows. A failure that happens only on GitHub is then half solved. The same browser GitHub uses can be downloaded and run locally (`CHROMIUM=…`).
- GitHub checks each site in its own job, all at once. Don't add `--with-deps`: its system packages hung for four minutes.
- An experiment that the page reports: write it in C, port it to the page, and compare exact values on hundreds of random positions before believing either.
- Gaps filled by guessing (who starts, may he go back) belong in the experiment too: change each one and see whether the answer survives.
- Canvas shadows and long rods need to fade before the edge of the canvas, or the page shows where the canvas is.
- Before a page says "never", try to break it: another rule, another strength. "The gap never closes" held in the first runs and was wrong in the next.
- A table of five columns does not fit a phone. Put each row's name on its own line above its numbers.
- Safari's engine gives `getPropertyValue` strings back in double quotes, Chrome as they were written.
- One WebGL canvas can serve many frames: move it to the one being used and leave a plain copy behind. Browsers allow only about sixteen at once.
- Time a few steps on the real canvas before starting, and give a weak machine a smaller sheet and still pictures. A budget per frame keeps the page alive when the guess is wrong.
- Half-float textures lose tiny amounts at every step. Do slow things (drying, seeping) every eighth step with a bigger amount.
- An element taken out of the page keeps its pixels, so what a resize hides can be kept too: shrink and grow the window after using a page, not only before.
- A button that asks for a permission needs an answer for no, and for a device that never replies.
- A tap and a drag end the same way: test a tap by itself.

- The owner finds single-idea pages nice and wants more ambition: fewer sites, bigger ones, with live data, a server, and something that grows. A key for a data service is fine if it can be had without an account of the owner’s.
- Anything that fills a gap in measurements can invent an event. A straight line over eight missing seconds looked like a tremor on all stations at once, each time the recorder restarted. Keep what is needed to join on, and leave real holes empty.
- After a change to a service that never stops, look at its output around the restart, not only at whether it runs.
- Real-time servers: go on from packet numbers, not from a time. They look for the moment from the newest packet backwards and stop at the first late one.
- Instruments lie. Compare each with its neighbours over a long time, and leave out what is far too loud or never moves. Don’t show “the quietest one”: it is usually broken.
- A measurement 600 km from a town says nothing certain about the town. Say whose it is.
- A page that lives on a server’s data gets its tests from a stand-in with known values (`before` in the test file), so that the check on GitHub needs no server and the numbers can be checked to the micrometre.
- Tie every fade and slide to the clock, not to the frame, or a slow computer shows another page.
- Play by the data’s clock, not by the visitor’s. A computer whose clock was a minute fast showed an empty globe. The `Date` header of any small file says what time it really is, and the newest data is the last moment there is to show; after that the picture holds still and says why.
- A stand-in for a server must refuse what the real one would refuse. Mine handed out files from the future, so the page never had to wait in a test. And after writing a test for a mistake, put the mistake back once: two of three went unnoticed at first.
- Everything a program counts belongs in what it hands over to its next start. One forgotten number, and a restart could cost a ten-minute file.
- Words that a screen reader reads out (`aria-live`) must hold only what changes rarely. A figure that changes several times a second goes next to them, outside.
- Full-page pictures of a tall page with WebGL fail: photograph it screen by screen.
- Before writing how good a calculation is, hide each measurement and work it out from the others. My first figures were far too kind. A dated event outside the data (the Rhine in 1986) is worth more still.
- When one measurement speaks for its neighbours, ask what a strange one does to them. A gauge taken for another river gave brooks 800 m³/s; nobody would have seen it in a table, but on a map they were fat lines where no big river is.
- A scene that follows the clock has to be looked at at every hour and in every weather. By night the boat could hardly be seen, and it needed a light of its own.
- A page test can run the real service in the same process, with a clock that can be put forward: the next day comes in a millisecond. Nothing has to be imitated then except the measurements.
- Words about the present must come from the data, not from the last picture drawn: after changing boats the page spoke of a blue sky at two in the morning.
- Long work on data goes in steps that each leave a file, so a mistake in the last one costs a minute. Read the packed file back and compare it with what went in.
- A shortcut in the data comes back where nobody looks. Lakes were only sought inside France, so boats crossed Lake Geneva at the speed of a river. Follow the longest and the oddest cases to the end, by name.
- Rules for words have to be tried on every name in the data, not on ten good examples. Which French article goes with a river, a lake or a castle took word lists, and the wrong ones only showed when all of them were printed.
- When several scripts share one page, a new name at the top of one can stop another. Load them together after every change.
- A page that opens with a still picture and then goes live: same lens, same light and same crop to the pixel, or everybody sees the change. Make the still with the page itself.
- The window and a print of another shape should show as much sky as each other. Fix the diagonal field of view, not the width.
- Half-float pictures end at 65,504. A full Moon over a night sky is brighter than that, so hold its disc back before it is drawn. The eye does the same.
- “Wait until it is calm” needs a list of waiters: the second caller replaced the first, and the page waited for ever.
- An archive that takes up to 30 seconds: show at once what needs no archive (the Sun, the Moon, the land), and say what is still on its way.
- To say how good a model is, compare it with people who were there. 282 cloud reports gave one honest number for the page and 282 skies to open.
- From disk (`file://`), a font preload fails in Chrome and `Blob.stream()` inside a worker fails in Safari. Leave the first out; write the bytes into the stream by hand instead of the second.
- A test script that hides a part of the page changes what the page measures. Scroll instead.
- `docker compose up --build` gave every image a new id each time, so each update restarted the recorder. `BUILDX_NO_DEFAULT_ATTESTATIONS=1` keeps the id when nothing changed.
- A worker with one “current place” in shared variables mixes two jobs as soon as something is awaited between them. Each job keeps its own state, a newer one stops it, and every later question names the job it belongs to.
- Know the limits of a service at both ends: Open-Meteo's archive refuses the last hours of 1939 and its forecast refuses last year, so a film that reaches into this week needs both. My stand-in answered everything, for the second time.
- A plain `{}` as a lookup table knows `constructor`. For keys that come out of a link, use a `Map`.
- Whatever takes a picture has to wait until everything in it has arrived, also when somebody presses the button at once.
- Look at the edges of a list before designing around its middle. Nearly three thousand radio stations, and nothing at all from 1926 to 1935: the first decade of the dial was silent until the whole directory had been searched for old music by name, by tag and by artist, and 1,200 more stations had been listened to.
- The earliest date in an encyclopedia is often a typing error, and the obvious cure (ask for two witnesses) moved real classics by decades. What worked: a few lone dates only lose against a crowd that comes later. Try such a rule on thousands of real cases, sorted by how many people will see them: five versions in a row broke something that the one before had right.
- Old recordings are known by their CDs. An encyclopedia of records may also keep the dates of the recordings, in another table.
- What somebody close to the thing writes beats the encyclopedia. Stations with old records name the year of the very record they play; the encyclopedia knows the CD of 1991.
- If only things from a known range can be right, say so per source, and an answer outside it is none. That took “Glenn Miller, 1979” off the dial.
- Things that were picked for a reason may not speak for the whole. Stations chosen for their old music are on the dial, but not in the comparison of countries.
- Players are few (Safari allows sound only from those that were touched once), and one that is still fading out counts as busy. Whoever is in a hurry takes the oldest of those.
- A timer that was cleared still has its number in the variable. Set it to 0, or “is there one running?” says yes for ever.
- Chromium calls a web page in the place of a sound file a failed request. A made-up dead station answers rubbish with the type of a sound file.
- A scale that ends today takes its end from the calendar. This one was built nine days before New Year.
- You pay for what is sent, not for what you read. Opening a stream to read one title fetched 75 kB, because the server had long sent more when the line was closed. A small receive window (`tcp_rmem`) halved it.
- News that is handed out in blocks of time belongs into the block that is open when it arrives, and not into the one when it happened. Filed by the start of the song, one change in five came after its block had been handed out, and the page never heard of it.
- Whatever waits for an animation frame waits for ever in a tab that nobody looks at. The bricks to fall piled up by the thousand while the radio played in the background. Don't queue what nobody sees; lay it out anew when somebody looks.
- A finger that scrolls the page across a control ends in `pointercancel`. That is not a finger that lets go.
- A service that keeps a diary should also save where it stands. Reading three days again took 36 seconds and all its memory; the saved state takes one.
- A server that follows a stranger's address must refuse everything that is not on the open internet, after every redirect too.
- Two services must never write the same log. Stop the trial before the real one starts.
- A directory fills in what nobody told it. Of the 1,393 radio stations whose town I was going to show, 545 had only been put in the middle of their country or state. Count how many share the very same point before believing a coordinate.
- The first record that an encyclopedia knows of a singer who died in 1937 can be a CD of 1991. The dates of a life tell when a “first year” can't be one, and then no year is better.
- The same song stands under several names: “Happy Xmas” is by “John & Yoko”. File it under everybody behind it, and read the most played titles through by hand, because that is what most people will see.
- Before building a service, ask whether the page can do it alone. All three that I had built could go: a seismometer server speaks WebSocket, the rivers of France fit into 7 MB, and four radio stations in five let any page read what they are playing.
- Something that listens to three thousand stations can be replaced by a list of whom to ask. A day of listening tells which sixty stations like a year best; asking those finds a song from it within a second or two, for most years since 1958.
- The test browser is not the browser. Without its music codecs it sat in front of most streams for ever; the same page in Chrome played after half a second. Try real streams in Chrome and in Safari's engine.

## Backlog (strongest first)

- Live sites on free public APIs (the owner’s idea, 2026-12-22): only ones that say in their terms that this is fine. Test them with recorded answers, and give the page something to say when the service is down. The server can listen, keep and add up, so a page may show what nobody else keeps. Tried and working without a key: Wikidata, radio-browser, NOAA tides, NOAA space weather, the Cleveland and Met museums, NASA GIBS, Open-Meteo’s archive (not for commercial use), Open Food Facts, Nager.Date, Datamuse, Hub’Eau.
  - Relay: a chain of lives, each born before the last one died, back to the oldest dates known (Wikidata).
  - Seven in the morning: always a radio station where it is 7 a.m., all the way round the Earth.
  - Actual size: works of art at their true size on your screen, next to each other.
  - Between the tides: when the beach is there, and what lives at each height.
  - Flip the Earth: the same satellite picture with south at the top, day after day.
  - A year of public holidays: somewhere it is nearly always a holiday; find the shortest route that never works.
- The wolf fifth: why a piano cannot be in tune; move the wolf around the circle of fifths.
- Loom: weave structure designer with real drawdown, WIF export.
- Cross-dating: slide a beam along a tree-ring chronology until it locks; HH-39 (1929).
- Le télégraphe piraté (French): the Chappe line and the Blanc brothers, 1834-36.
- Cams: draw a motion, get the cam and the machine.
- Sundial maker: a paper sundial computed for your address, to print and fold.
- Errors of the scribes: rebuild a lost original from copies that disagree.
- Guilloché: a bank-note engraver for a country that does not exist.
- Slide rule: a working one, with lessons.
- L'horloge de Bourges (French): the 1424 astronomical clock, running.
- Inglenook: a daily shunting puzzle.
- Night band: a shortwave radio full of generated stations.
- Also: Chladni figures, a rose window, the bee’s dance, siteswap juggling, a type case, drystone walls, the mother sauces, broad-nib lettering, a dinghy trainer.

