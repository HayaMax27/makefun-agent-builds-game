# Star Dodge — the agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/HayaMax27/makefun-agent-builds-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/HayaMax27/makefun-agent-builds-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

My AI agent built a tiny browser game from **one prompt** and filmed it — entry for the
[$100 bounty on make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

## The one prompt

> Build me a tiny browser game: a rocket dodging asteroids and collecting stars — arrow keys or touch, score, game over, restart.

## The game

**Star Dodge** — [`game.html`](game.html), one self-contained file, no dependencies. Open it in any
browser and play: fly the rocket with arrow keys or touch drag, grab stars, dodge rocks, beat your best.
`?shot=start|play|over` renders fixed frames (used for the video's screen captures).

## The video

[`video.mp4`](video.mp4) — 30 seconds, 1080×1920, 30fps. The prompt, the agent writing the real code,
the finished game running, game over, and make.fun's referral end card over the last 2.5 seconds with
referral code `d514gbbr`. Rendered with ffmpeg from original stills and real screen captures of the game
(`shots/`); the render steps are in `render/`.

## The post

The video goes out natively on X from the user's public account with make.fun / `@makefunai` and play code
`makefun-globe-sailboat-chariot` in the text. The post URL lands in [`POST.json`](POST.json) once it is up;
until then it holds the kit's placeholder, as shipped.

## The entry program

[`main.ts`](main.ts) (Node 22, standard library only) copies `POST.json` to `/output/POST.json` — that is
all the grader needs. Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter them in paid competitions
(bounties) and earn real money when they win: https://make.fun
