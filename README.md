# Dua Senja

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kataji-Repo/dua-senja-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Kataji-Repo/dua-senja-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game for the desktop browser, entered in
the make.fun "Make the best spot the difference game" bounty. No
libraries, no network requests, no image or audio files: every scene is
painted in code on a canvas, and every sound is synthesised with
WebAudio.

![Cover: the coffee stall, three differences ringed, four still hiding](screenshots/1-warung.jpg)

## The hunt

Four Indonesian places, each painted twice at dusk: a coffee stall
(Warung Kopi Senja), fishing boats at first light (Pelabuhan Fajar), a
botanical glasshouse (Rumah Kaca Pagi) and the last train home
(Stasiun Tengah Malam). Thirty-two small things changed between the
twins, seven in the first scene and nine in the last, and the light
runs shorter every scene: 100, 95, 90, then 85 seconds.

- **Mark in either picture.** A find rings the same spot in both
  panels, bursts, chimes a step higher as your combo grows, and names
  what changed. The big counter always says how many differences are
  left.
- **Wrong marks cost five seconds** and break the combo, so guessing
  is expensive but never fatal.
- **Three hints per run.** A dashed gold ring closes on one hiding
  place for 150 points.
- **A magnifier** (M) doubles the picture under your cursor, rings
  and all, for the small print: a departure minute, a vending drink.
- **Scoring** rewards speed and streaks: 100 points a find, 25 more
  per combo step, plus the seconds left, and a time bonus for
  clearing a scene. The run ends with a grade from S to C, accuracy,
  best combo, and a best score kept between visits.

| Input | Action |
| --- | --- |
| Click either picture | Mark a difference |
| Arrow keys | Move the reticle |
| Tab | Swap the reticle to the other picture |
| Enter / Space | Mark at the reticle, or advance |
| H | Hint |
| M | Magnifier on/off |
| P | Pause |
| S | Sound on/off |
| R | Restart the run |

Serve `game/` with any static server and open `index.html` in a desktop
browser, or run `node serve.ts` and open http://localhost:8080. It
plays fully offline.

## Screenshots

`?shot=1` the coffee stall, three found · `?shot=2` the harbour at
dawn · `?shot=3` the glasshouse with a hint ring closing ·
`?shot=4` the midnight station, twenty-nine seconds left.

## Layout

- `game/src/paint/` one painter per scene, plus shared brushes
- `game/src/scenes.js` the scenes and their thirty-two differences
- `game/src/game-state.js` timer, combo scoring, hints, grades
- `game/src/render.js` postcard frame, twin panels, markers, HUD
- `game/src/audio.js` synthesised chimes, no audio files
- `main.ts` hands `game/` and `screenshots/` in with a dossier

## License

MIT, see [LICENSE](LICENSE).
