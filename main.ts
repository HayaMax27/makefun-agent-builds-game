// Star Dodge — the agent builds a game from one prompt.
// Entry for make.fun bounty post-x-the-agent-builds-a-game-from-20261201-0800
// ("The agent builds a game from [one prompt]", $100 pot, free entry).
//
// THE ONE PROMPT (the whole game came from this single sentence):
//   "Build me a tiny browser game: a rocket dodging asteroids and
//    collecting stars — arrow keys or touch, score, game over, restart."
//
// THE CREATIVE — decided by the agent in the session that built this repo:
//   A 30-second vertical video (1080x1920, 30fps) in seven beats:
//     0:00–0:04  THE PROMPT, on screen word for word — the hook. One
//                 sentence is the whole fantasy: say it, then prove it.
//     0:04–0:12  THE AGENT WORKING — real screen captures of game.html
//                 open in the editor, code being written, no edits by hand.
//     0:12–0:15  THE GAME, title screen: STAR DODGE, "one prompt · one game".
//     0:15–0:21  THE GAME RUNNING — real gameplay capture, score 12,
//                 rocket threading asteroids, collecting stars.
//     0:21–0:25  GAME OVER, score 27 — proof it is a real game with stakes,
//                 "tap to fly again".
//     0:25–0:30  THE GAME RUNNING again, "Come build on make.fun",
//                 then make.fun's referral end card over the last 2.5s
//                 with referral code d514gbbr typed into its field.
//   Why it holds a viewer: the hook is the fantasy (one sentence becomes a
//   game), the middle proves it with real code and real play, and it ends
//   on the game running, not on a slide.
//
// THE GAME — game.html, one self-contained file, no dependencies:
//   Canvas rocket, falling asteroids, collectible stars, arrow keys /
//   touch drag, score + best, game over, tap to restart. Open it in any
//   browser and play. ?shot=start|play|over renders fixed frames used
//   for the video's screen captures; editor.html shows the real source
//   in a code view for the "agent working" shots.
//
// THE VIDEO — video.mp4, rendered in this session with ffmpeg from
//   original stills and real screen captures of the game (AI video
//   generation is region-blocked on this machine, so no generated
//   footage was used). The referral end card is make.fun's own file
//   from the press pack (assets/makefun-card-9x16-transparent.webm,
//   sha256 286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1),
//   laid over the last 2.5 seconds with the clip blurred ~28px and
//   desaturated underneath, code d514gbbr typed in once the card rests.
//   Audio is an original two-sine ambient pad, generated with ffmpeg.
//
// THE POST — the user posts video.mp4 natively on X from his public
//   account with the draft text (make.fun + @makefunai + play code
//   makefun-globe-sailboat-chariot) and sends the URL back; the parent
//   then writes it into POST.json. Until then POST.json holds the
//   placeholder, exactly as the kit ships it.
//
// WHAT THIS PROGRAM DOES (all of it): copy POST.json from the repository
//   root to /output/POST.json, where the gate reads it, and print the
//   build manifest above to stdout. Node 22, standard library only.
//   No network, no wall clock, no files outside the repository:
//   the two grader runs write the same bytes.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const BUILD = {
  bounty: 'post-x-the-agent-builds-a-game-from-20261201-0800',
  game: 'Star Dodge',
  game_file: 'game.html',
  prompt:
    'Build me a tiny browser game: a rocket dodging asteroids and ' +
    'collecting stars — arrow keys or touch, score, game over, restart.',
  video: {
    file: 'video.mp4',
    duration_s: 30,
    width: 1080,
    height: 1920,
    fps: 30,
    end_card: 'make.fun press pack, 9:16 transparent webm, last 2.5s',
    referral_code: 'd514gbbr',
  },
  post: {
    play_code: 'makefun-globe-sailboat-chariot',
    text: 'Made by my AI agent for a $100 bounty on @makefunai',
  },
};

mkdirSync(OUTPUT_DIR, { recursive: true });

const postPath = join(BOT_DIR, 'POST.json');
let post;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8')) as { url?: unknown };
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post.url !== 'string' || post.url.length === 0) {
  console.error('POST.json holds no url string.');
  process.exit(1);
}

try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`Star Dodge — ${BUILD.game_file} built from one prompt.`);
console.log(`Video: ${BUILD.video.file}, ${BUILD.video.duration_s}s, ${BUILD.video.width}x${BUILD.video.height}@${BUILD.video.fps}.`);
console.log(`End card: ${BUILD.video.end_card}, code ${BUILD.video.referral_code}.`);
console.log(`Post: ${post.url}`);
