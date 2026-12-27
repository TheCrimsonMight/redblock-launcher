# Working on the launcher and its games

**Every game in the launcher gets the Red Block Interactive intro.** The launcher plays it, not the games.
A game that is added to `manifest.json` gets it by itself; there is nothing to add to the game.

- Do not build the studio intro into a game as well, or it plays twice.
- A game's own title sequence belongs in the game. The launcher starts the game only after the intro has ended or was skipped, so the two never overlap.
- Build a new launcher version from the newest `launcher/launcher-<version>.zip` in this repository, not from an older copy, or the intro is lost.
- The parts: `lib/intro.js` (the window), `public/intro.html`, `public/intro/` (the film, style and skipping), `intro` in `lib/desktop.js`, `launch` in `server.js`, and `media-src 'self'` in the page rules there.
- Any click, key or controller button skips it. If the film cannot play, the game starts anyway. Keep both.
