# Gobble Dash — A Turkey's Great Escape

[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/competitions/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Xyzar29/turkey-run-game/rank.svg)](https://make.fun/competitions/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Xyzar29/turkey-run-game/reward.svg)](https://make.fun/competitions/turkey-run-game-01)

A turkey escape game for the [make.fun turkey-run-game-01 bounty](https://make.fun/competitions/turkey-run-game-01).
Thanksgiving is coming and the farmer is coming faster: run, jump, double-jump
and slide from the farmyard, through the barn, into the kitchen — and out the
other side to freedom at 1500 m.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network, no build step, no files outside `game/`.

- **Space / ↑ / W / click** — jump (press again mid-air for a double jump)
- **↓ / S** — slide under the swinging carving knives
- **P / Esc** — pause, **M** — mute

Grab corn to score and slow the farmer down. Every stumble lets the farmer
close in — three stumbles (or the farmer catching up) and you're caught.
Golden corn is worth 50, feathers give a life back. Reach 1500 m to escape.

## What is in here

- `main.ts` — the make.fun entry program: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` with `buildDossier`.
- `game/` — the playable game as static files: `index.html` plus one module
  per job under `src/` (`config`, `audio`, `input`, `world`, `render`, `main`).
  All art is original canvas vector art; all sound is synthesized with the
  Web Audio API.
- `screenshots/` — four real renders of the game running in a desktop browser:
  the title screen, a farmyard run, the kitchen stage, and the caught screen.
- `vendor/makefun-game.ts` — the kit's dossier library, copied unchanged.

## License

MIT — see [LICENSE](LICENSE).
