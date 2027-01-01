# CoreJBH.github.io

The website of CoreJBH, served by GitHub Pages at <https://corejbh.github.io/>.

It is plain HTML and CSS with one small script. There is no build step and no framework.
Every page, image and video is in this repository. The site sets no cookies, runs no
analytics and loads nothing from another host.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/pocketcore/`, `/pocketcore/privacy/` | PocketCore and its privacy policy |
| `/zerowallet/` | ZeroWallet |
| `/transact/` | TransAct (`/cleanswap/` redirects here) |
| `/nodepulse/` | NodePulse |
| `/pocketcore-archive/privacy/` | Privacy policy of PocketCore Archive |
| `/hashes/`, `/hashes/privacy/` | Hashes and its privacy policy |
| `/coradian/` | Coradian |
| `/shadowcore/`, `/shadowcore/privacy/` | ShadowCore and its privacy policy |

ShadowCore is not listed on the home page. Tap the tesseract five times, or type `shadow`, to
find it. `assets/js/site.js` adds its card, tile and footer link and removes them again.

## After an app release

```sh
python3 tools/update_releases.py   # version, file, size and SHA-256 from the latest GitHub releases
python3 tools/check_site.py        # links, tags, versions, no remote resources
```

`releases.json` holds the published version of every app. The pages mark each value with
`data-rel="<app>.<field>"`, so the script knows what to change. Read the page afterwards,
because a new version can change what the text says.

Download links always name the exact version. A link to `releases/latest/download/<old file name>`
breaks as soon as the next version is out.

## Writing

- English only, in short sentences. Say what it does first, then give the exact name of the algorithm.
- State only what the app's code does. Each app page keeps its "Know the limits" section.
- Leave out personal details: names, places, mail addresses, wallet balances, real peer addresses and
  the location fields of a signing certificate. The SHA-256 of the certificate is enough.

## Pictures

App screens appear on the app pages only, never on the home page or in link previews. Each app page has
one clip and no still pictures; the WebP file is the first frame, shown until the clip plays. Do not use
captures from a personal phone. A clip shows only what the app really does; people who prefer less
motion see its still picture. The pictures are WebP, 600 px wide, without a status bar or metadata.

| Files | Source |
| --- | --- |
| `pocketcore-*`, `zerowallet-*`, `coradian-*`, `hashes-*`, `shadowcore-*` | Drawn from the app's layout and colors in its source, with example values |
| `nodepulse-*` | NodePulse 1.2.2 in a browser, fed with the public test data in its `fixtures/` folder |
| `transact-*` | TransAct 0.7.4 in a browser with a local test chain and an example price |
| `<app>-motion.mp4` | The clip at the top of each app page: 11 to 19 seconds that end where they begin, 30 frames per second, 600 px wide, H.264, no sound. Same source as the app's picture |
| `og-*.jpg` | Link previews, 1200 × 630 |

## Colors

`assets/css/site.css` has one palette per app. A page picks it with a class on `<body>`:
`theme-zerowallet`, `theme-transact`, `theme-nodepulse`, `theme-hashes`, `theme-coradian` or
`theme-shadowcore`. The home page and PocketCore use the default blue. After a change to the
stylesheet, the script, a clip or its picture, raise the `?v=` in the pages.

## Data for NodePulse

NodePulse reads two files from this site, so their addresses must not change.

- `nodepulse/l1-snapshot.json`: the latest Bitnodes round. `python3 tools/update_l1_snapshot.py`
  refreshes it and keeps the old file if any request fails.
- `nodepulse/entities.json`: the table of known holders.

## Run it locally

```sh
python3 -m http.server -d . 8080
```

Then open <http://127.0.0.1:8080/>. Pushing to `main` publishes the site.
