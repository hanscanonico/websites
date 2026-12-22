# Loop log

The brief: keep making websites, on any topic, with whatever it takes, until told to stop.

## How one round goes

1. Pick from the backlog, or something better. It must differ from the last few in subject, form, look and mechanic.
2. Check the facts that carry the site before writing copy. Read the source itself; popular versions are often wrong.
3. Work on a branch in its own worktree. Build in `<slug>/`: static, self-contained, works from `file://` (classic scripts, no fetch, no modules), own fonts.
4. Look at pictures at 1280, 720 and 390 wide, fix what is weak, and look again.
5. Check any number the page claims by running it (simulation, reference library).
6. Test, picture, gallery entry (see README), then a pull request, merged once the check is green.
7. Log it here.

## Made

| Site | Look (do not repeat soon) | Type | Mechanic |
|---|---|---|---|
| three-lights | sea chart paper, land buff, magenta, night blue; split screen chart + horizon | Alegreya + Alegreya Sans | canvas horizon you turn, SVG-free canvas chart, web audio sequencer |
| ghost-ancestors | pink ground, cobalt / sea green / vermilion / wine; big sentence with the control inside it, disc fraying into the page | Familjen Grotesk | canvas fan chart, karyotype, dripping descent chart; seeded meiosis simulation |
| topinambour (French) | white glazed tile wall, cobalt, manganese violet, Nevers blue section; the whole page sits on one tile module | Jacques Francois | 366 drawings by a brush engine on canvas, painted stroke by stroke; birthday typed on tiles; calendar maths from computed equinoxes; faience plate as a decimal clock |
| trebles-going | English lithograph: chalk blue belfry, distemper yellow room, ink beam, crayon grain, red last section; white paper pinned on the wall | Besley (Clarendon) | rhythm game on the audio clock, synthesised bells, pendulum maths for the swing, braid puzzle, nested blocks |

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

## Backlog (strongest first)

- Shear line: pick locks through history, up to Hobbs and the Great Lock Controversy of 1851.
- The wolf fifth: why a piano cannot be in tune; move the wolf around the circle of fifths.
- Loom: weave structure designer with real drawdown, WIF export.
- Cross-dating: slide a beam along a tree-ring chronology until it locks; HH-39 (1929).
- Le télégraphe piraté (French): the Chappe line and the Blanc brothers, 1834-36.
- Cams: draw a motion, get the cam and the machine.
- Sundial maker: a paper sundial computed for your address, to print and fold.
- Errors of the scribes: rebuild a lost original from copies that disagree.
- Guilloché: a bank-note engraver for a country that does not exist.
- Slide rule: a working one, with lessons.
- Kubelka-Munk pigments: mix historical paints, including the lethal ones.
- L'horloge de Bourges (French): the 1424 astronomical clock, running.
- Inglenook: a daily shunting puzzle.
- Night band: a shortwave radio full of generated stations.
- One-page type foundry: draw with sliders, download a real font.
