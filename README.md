<p align="center">
  <img src="favicon.svg" width="72" height="72" alt="Recomp Tracker logo">
</p>

<h1 align="center">Recomp Tracker</h1>

<p align="center">
  Every console game recomp &amp; native PC port, in one place.<br>
  <a href="https://swrd1337.github.io/recomp-tracker/"><strong>Open the tracker →</strong></a>
</p>

<p align="center">
  <img src="og-image.png" alt="Recomp Tracker preview" width="720">
</p>

## What is this?

A **recomp** (static recompilation) takes a console game's original code and translates it into a program that runs natively on PC. You don't need an emulator, and you often get extras like high frame rates, widescreen, ray tracing and mod support. Well-known examples include *Zelda 64: Recompiled* (Majora's Mask) and *Unleashed Recompiled* (Sonic Unleashed).

New recomps appear almost every week. This site lists them all in one place: what's released, what's in beta, what's in development, and what's only rumored, such as GTA VI or Bloodborne.

## Features

- **Curated list:** hand-checked projects with platform, recompiler tool, status, and latest version.
- **Automatic discovery:** each time the page loads it searches GitHub for new recomp repos and shows them under **New on GitHub**, so new projects appear without anyone editing the site.
- **Search, filter and sort:** by name, platform, status, or GitHub stars.
- **Light & dark mode:** a clean [shadcn/ui](https://ui.shadcn.com)-style design.
- **No build step:** plain HTML, CSS and JavaScript, with no frameworks or dependencies.

## Adding or updating a recomp

All curated data lives in one list at the top of [`app.js`](app.js). Add an entry like this:

```js
{ game: "Star Fox 64", project: "Starfox 64: Recompiled", platform: "N64", tool: "N64Recomp",
  status: "released", latest: "v1.0 · 2026-01", url: "https://github.com/owner/repo" },
```

| Field      | Meaning                                                             |
|------------|---------------------------------------------------------------------|
| `game`     | The original game's title                                           |
| `project`  | The recomp project's name                                           |
| `platform` | Original console (`N64`, `Xbox 360`, `PS2`, …)                      |
| `tool`     | Recompiler used (`N64Recomp`, `XenonRecomp`, `PS2Recomp`, …)        |
| `status`   | `released`, `beta`, `development` or `unverified`                   |
| `latest`   | Latest version and/or date (optional)                               |
| `url`      | Project repo or best source link                                    |
| `stars`    | GitHub star count (optional, used by "Most stars" sorting)          |

If a project already shows up under **New on GitHub**, adding it to the curated list moves it out of that tab automatically.

Pull requests are welcome.

## How auto-discovery works

The browser asks GitHub's public search API for repositories with "recomp" in the name and at least 10 stars. It then:

- skips forks, archived repos, recompiler tools, and launchers,
- guesses the console from the repo name and description,
- hides anything already in the curated list.

Results are cached in your browser for one hour to stay within GitHub's rate limit. If GitHub can't be reached, the curated list still works.

> ⚠️ **Auto-discovered entries are not reviewed.** Some repos may be fake or unsafe. Only download from projects you trust.

## Run locally

Open `index.html` in a browser. To serve it over HTTP instead:

```sh
python3 -m http.server
```

## Deploying

The site is hosted on GitHub Pages from the `master` branch. Pushing to `master` updates it within a minute. If you fork it to a different URL, update the address in the `<head>` meta tags of `index.html`.

## License

[MIT](LICENSE): free to use, modify and share.

## Disclaimer

This site only links to third-party projects; it hosts no game files. Recomps require your own legally obtained copy of the game. Not affiliated with Nintendo, Sony, Microsoft or any game publisher; all game titles and trademarks belong to their respective owners.
