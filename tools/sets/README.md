# The ten radios of Any year now

Modelled by script and rendered with [Blender](https://www.blender.org) 5.2, twice for every decade: once for wide windows and once for upright ones. Dial, knobs, loudspeaker and keys stand in the same places on all of them; `any-year-now/skins.js` knows where.

- `radios.py`: the ten radios and the walls behind them. `blender -b --factory-startup -P tools/sets/radios.py -- 80 wide 1 96 /tmp/80-wide.png` renders the eighties in full size with 96 samples; `tall` instead of `wide` for the upright picture, .3 instead of 1 for a quick look.
- `kit.py`: wood, cloth, plastic, chrome, letters and light, which all of them share.
- `patterns.py`: draws the wallpapers into `pat/` (needs ImageMagick).
- `fetch.py`: fetches the textures and the light of the room from [Poly Haven](https://polyhaven.com) (CC0) into `tex/`.

The lettering needs these fonts in `fonts/`, all from [Google Fonts](https://fonts.google.com) under the SIL Open Font License: Limelight, Oleo Script Swash Caps (bold), Yesteryear, Outfit (600), Shrikhand, Michroma, Baloo 2 (800), Comfortaa (700) and Chango.
