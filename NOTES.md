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

## Backlog (strongest first)

- Live sites on free public APIs (the owner’s idea, 2026-12-22): only ones that need no key, answer browsers from any address and say in their terms that this is fine. Test them with recorded answers, and give the page something to say when the service is down.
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

