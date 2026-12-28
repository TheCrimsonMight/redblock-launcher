# Working on the launcher and its games

**Every game in the launcher has the Red Block Interactive intro built in.** The game plays it, in its own window. The launcher has no intro any more (since 1.7.0).

Adding or updating a game:

1. Before it goes into `manifest.json`, check that the game itself plays the intro first. If it does not, build it in. Never offer a game without it.
2. Do not put the intro back into the launcher, or it plays twice.
3. Run `node tools/check-intro.mjs`. It fails if a game in `manifest.json` does not ship the film.

What the intro has to do in a game:

- It plays inside the game's window, in the window mode the player chose, and never changes that mode.
- The screen stays black from the end of the film until the game shows. The desktop never appears in between.
- Any key, click or controller button skips it. If the film cannot play, the game starts anyway.
- The game's own title sequence and its music start only after the film has ended or was skipped.

For Unreal games: `Content/Movies/RedBlockIntro.mp4` as a startup movie. Take it from Warfighter or Asteria Online. The film, its Blender scene and its sound are in the private repository `TheCrimsonMight/horse-game`, branch `studio-intro`.

Launcher versions: build a new one from the newest `launcher/launcher-<version>.zip` in this repository, not from an older copy.
