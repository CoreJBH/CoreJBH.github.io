# CoreJBH.github.io

Static site for **CoreJBH**, **PocketCore**, **Coradian**, **Core Labs**, **Hashes** and **ShadowCore**, served by GitHub Pages at
<https://corejbh.github.io/>.

No build step, no framework, no external host. Every page, stylesheet, script and
image is in this repository; there is no CDN, no web font, no analytics and no
cookie.

```
index.html                     CoreJBH — Verify, don't trust
pocketcore/index.html          PocketCore landing page
pocketcore/privacy/index.html  Privacy policy (canonical)
pocketcore/privacy.html        alias that redirects to the policy
hashes/index.html              Hashes landing page
hashes/privacy/index.html      Hashes privacy policy
zerowallet/index.html          ZeroWallet landing page
coradian/index.html            Coradian landing page
core-labs/index.html           Core Labs landing page
shadowcore/index.html          ShadowCore landing page
shadowcore/privacy/index.html  ShadowCore privacy policy
transact/index.html            TransAct landing page (CleanSwap until v0.7.0)
cleanswap/index.html           old CleanSwap address: redirects to /transact/
404.html                       GitHub Pages not-found page
assets/css/site.css            the whole design system
assets/js/site.js              copy-to-clipboard, the install hook and the ShadowCore easter egg
assets/img/                    brand art, tesseract mark, PWA and app icons, screenshots
assets/img/favicon.svg         the master tesseract mark every install icon is rendered from
manifest.webmanifest          install metadata: #000000 field, standalone, any + maskable icons
sw.js                         service worker: lets the site install as a real app, caches nothing
tools/check_site.py            offline link, tag and remote-resource check
tools/make-icons.py            renders every install icon and the navbar mark from favicon.svg
tools/update_l1_snapshot.py    refreshes nodepulse/l1-snapshot.json from bitnodes.io/api/v1
nodepulse/l1-snapshot.json     the current Bitnodes L1 round, the file NodePulse reads
nodepulse/entities.json        the verified entity table NodePulse adopts when it is newer
.nojekyll                      serve files as-is, no Jekyll processing
```

## The seven projects

The home page names seven in PascalCase — PocketCore, ZeroWallet, TransAct,
NodePulse, Hashes, Coradian and Core Labs — and shows the version each one ships. ShadowCore is the
seventh and is not on the page at all: `assets/js/site.js` builds its teaser, its
project tile and its footer link when the easter egg opens, and removes them
when it closes, so a plain load of `/` shows six tools and no mention of the
other. Five quick taps on the header brand (or the hero tesseract, or the
flagship mark, or typing `shadow`) opens it; `[ EXIT SHADOW MODE ]` or a reload
puts the page back. When a release goes out, change the version in `site.js`
for ShadowCore and in `index.html` for the rest, and in the list below.

Coradian is one more tile in the same 2×2 grid and the same card as the rest:
same icon, name, description, meta and version links — no wider tile, no extra
preview inside a card.

| Project | Version shown | Release link |
| --- | --- | --- |
| PocketCore | v1.5.2 | <https://github.com/CoreJBH/pocketcore/releases/latest> |
| Coradian | v1.1.12 | <https://github.com/CoreJBH/coradian/releases/tag/v1.1.12> |
| Hashes | v1.0.2 | <https://github.com/CoreJBH/hashes/releases/latest> |
| ShadowCore | v1.0.2 | <https://github.com/CoreJBH/shadowcore/releases/tag/v1.0.2> |
| ZeroWallet | v1.3.1 | <https://github.com/CoreJBH/zerowallet/releases/latest> |
| TransAct | v0.7.3 | <https://github.com/CoreJBH/transact/releases/tag/v0.7.3> |
| NodePulse | v1.2.2 | <https://github.com/CoreJBH/nodepulse/releases/tag/v1.2.2> |
| Core Labs | v0.4.0 | not released yet |

PocketCore's card downloads the APK straight from
`releases/latest/download/pocketcore-v1.5.2-vc38.apk`; the Hashes page uses
the same shape, `releases/latest/download/hashes-v1.0.2-arm64-release.apk`. ShadowCore's
two links point at the tag instead, `releases/download/v1.0.2/shadowcore-v1.0.2-arm64-release.apk`,
because the page publishes the SHA-256 of that exact file. TransAct's card points at the
versioned asset too, `releases/download/v0.7.3/transact-v0.7.3-vc26.apk`, because v0.7.0
renamed the asset - `releases/latest/download/cleanswap.apk` no longer resolves - and since
v0.7.2 the asset name carries its versionCode.

ShadowCore's screenshots are **design mockups**, not device captures, and the
page says so under each one; the demo GIF was cropped above the old four-tab bar
so it does not show a navigation the released build no longer has.

## Themed app pages

`assets/css/site.css` holds one family palette and a small block per app page
that restates it. A page opts in with a class on `<body>`; nothing else on the
site changes.

| Page | `<body>` class | Palette |
| --- | --- | --- |
| `/` | (none) | the label's blue, the family look |
| `/pocketcore/`, `/pocketcore/privacy/` | (none) | the label's blue, carried by the tesseract |
| `/hashes/`, `/hashes/privacy/` | `theme-hashes` | CRT green: `#040a06` ground, `#00ff66`, mono headings, a scanline and a block cursor |
| `/nodepulse/` | `theme-nodepulse` | deep space: `#07091a`, `#7c4dff` signal, `#38bdf8` links, stars and an orbit hairline |
| `/zerowallet/` | `theme-zerowallet` | deep obsidian `#050811` with midnight navy and steel blue `#3b5998` / `#5b7db1` / `#7c98c8` |
| `/transact/`, `/cleanswap/` | `theme-transact` | obsidian green with the mint and gold arrows |
| `/shadowcore/`, `/shadowcore/privacy/` | `theme-shadowcore` | near-black with Monero orange |
| `/core-labs/` | `theme-corelabs` | the app's own field: `#000000` ground, `#22d3ee` cyan, teal `#0e7f93`, slate hairlines |
| `/coradian/` | `theme-coradian` | the app's own field: `#05080f` ground, `#00e5ff` neon cyan, teal `#168296`, slate hairlines |

Each themed page also takes its own app icon as favicon (32/192/512 and a 180
touch icon), its own `theme-color`, and a hue-shifted label mark in the header
and footer. When `site.css` changes, bump the `?v=` on the pages that load it.

## Local check

```sh
python3 -m http.server -d . 8080
# then open http://127.0.0.1:8080/

python3 tools/check_site.py   # links, tag balance, no remote resources
python3 tools/make-icons.py   # re-render the install icons (needs resvg-py)
```

## The L1 snapshot NodePulse reads

`nodepulse/l1-snapshot.json` is the object `CoreJBH/nodepulse`'s `fetch_l1.py` writes —
the same keys in the same order — as a plain file the app can fetch from
<https://corejbh.github.io/nodepulse/l1-snapshot.json> instead of waiting for a new APK
build. It carries the Bitnodes round's node count, height, country split, unique
coordinates with their country, client versions and the clear-net/Tor/I2P split.

`tools/update_l1_snapshot.py` rebuilds it from `bitnodes.io/api/v1`. Every value is what
Bitnodes reported for that round; if any endpoint fails or the crawl rolls over mid-run
the script stops and the previous file stays, because a half-fresh snapshot would be a
lie about its date.

```sh
python3 tools/update_l1_snapshot.py   # needs the network; writes nodepulse/l1-snapshot.json
```

## Install as an app

`manifest.webmanifest` plus `sw.js` make the site a real PWA: Chrome and Samsung
Internet build a WebAPK, so the home-screen entry opens without browser chrome
and shows `icon-512.png` — the tesseract wireframe on a pure `#000000` field —
instead of a white-framed shortcut. The worker caches nothing; it exists so the
install qualifies, and every request still goes to the network, so a deploy is
live on the next load.

A phone that already added the site keeps its old WebAPK until the entry is
removed and added again.

## Deploy

The repository is the site: commit to `main` and GitHub Pages publishes it
(Settings → Pages → Deploy from a branch → `main` / `/`).

## Facts that must stay in sync with the release

- APK version `v1.4.1-vc32` (versionCode 32), size 8,638,623 bytes
- SHA-256 `6141c997211ad3270ca828f607630bbc18174979702d6f012aed179579ea48ff`
- v1.4.1 is a presentation pass only: the daemon, package, ports, thermal guard, sync profiles and both
  wallet servers are the v1.4.0 (versionCode 31) code, and the four tab pictures under `/pocketcore/` are
  **design renders** of the v1.4.1 layouts — the page says so under each one — while the splash and the
  status card there are device captures of screens the release did not redraw. The renders' filled accent
  surfaces were repainted from the v1.4.0 cyan gradient to the deep blue-to-teal (`#1D4ED8` → `#0E7490`)
  that v1.4.1 ships, so the pictures match the release they illustrate
- 618 unit tests in the v1.4.1 build (617 in v1.4.0: 13 sparkline tests out, 9 sea and 4 flag tests in); the
  7 live-node tests that need a real `bitcoind` were not run in its container (625 with them)
- the local Electrum server binds `127.0.0.1:50001` (next free port up to `50010`), loopback
  only and off by default; the pruned-node sentence `Pruned node: shows current UTXO balance &
  new activity; pre-snapshot history unavailable` is the same on `/`, `/pocketcore/` and the
  app repository's `README.md`
- the local Esplora server binds `http://127.0.0.1:3000` (next free port up to `3010`), loopback
  only and off by default; it answers from the same wallet session the Electrum server scans and
  serves it as Esplora's JSON API, described on `/` and `/pocketcore/` the same way
- the Play `alpha` track still runs versionCode 22, ten versionCodes behind this APK
- the v1.3.2 privacy gates: the Esplora listener refuses a request whose `Host` is not `127.0.0.1`,
  `localhost` or `[::1]`, or that carries a non-loopback `Origin` (`Origin: null` included); the
  saved Electrum index is sealed with AES-256-GCM under the Keystore (`PCIX1:` envelope) and
  excluded from cloud backup and device transfer; an Electrum connection queues at most 64
  requests; `FLAG_SECURE` is on by default with a `Hide screens from recent apps` switch under
  SETTINGS → Privacy — described the same way on `/` and `/pocketcore/`
- the thermal guard's thresholds (40.0 °C duty cycle, 43.0 °C pause, 38.0 °C resume) and the
  Eco / Balanced / Full profile values are the same on `/`, `/pocketcore/` and
  `README.md` of the app repository; the guard is on by default and Balanced is the default profile
- daemon Bitcoin Core 32.1, `arm64-v8a`, Android 8.0+ (API 26), built against API 36 (Android 16)
- source: <https://github.com/CoreJBH/pocketcore>
- Hashes `v1.0.2` (versionCode 3), `hashes-v1.0.2-arm64-release.apk`, 2,677,695 bytes,
  SHA-256 `d2be72591bae597e193253f1d88631ead67f23b614fcd109daa159a73dc5b97d`, copied from the release's
  `SHA256SUMS.txt`; the demo GIF (`assets/img/hashes-demo.gif`) shows an example payout address, never a real one
- Coradian `v1.1.12` (versionCode 14, versionName `1.1.12`), `coradian-v1.1.12.apk`, 8,010,512 bytes,
  SHA-256 `db9fe5c3565556e11a536f0f575d252bac13a30bbdd59cda6d3ee701cb7d25e4`,
  signer certificate SHA-256 `1a5e1aec517513901bbee5683f7ae4bc500ca7e3567c95bf9eacdfa8a6d59e6e`
  (`CN=Coradian, O=Coradian, C=KR`, RSA 4096, APK Signature Scheme v2, the release key every version is signed with),
  `com.corejbh.coradian`, Android 8.0+ (API 26), built against API 36, `arm64-v8a` only (llama.cpp 1.1.1, CPU only, and
  whisper.cpp vendored under `app/src/main/cpp`); **302 unit tests, 0 lint errors (25 warnings)**. The compiled manifest
  declares one permission, `android.permission.INTERNET`, used for a Hugging Face GGUF download and the DuckDuckGo lookup
  while `Web` is on. `/coradian/` and the home page card carry this asset name and version
- **`/coradian/` carries no patch log.** The page describes what Coradian is at the shipped version and nothing else — no
  per-version paragraphs, no before/after figures, no "upgrading from" list. When a release ships, update only the version
  and versionCode, the APK size and SHA-256, the test and lint counts, and any spec sentence the release actually changed;
  what each release changed lives in the app repository's release notes, not on this page
- the APK's `libcoradian_llama.so` is 4,308,096 bytes (SHA-256
  `b86f8761ec3ace8db19149c71275ed9ebe2d5f5b7f69533831e8988d915ec6bc`) and `libcoradian_whisper.so` 899,808 bytes — the
  4.97 MB of the 7.64 MB that are the two engines; there is no GPU backend and no Vulkan header in the build. The page's
  facts block, its native-library note and the install section carry these sizes
- the `/coradian/` pictures are **layout renders, not device captures**, and the page says so under them: the hero is an
  animated render (`assets/img/coradian-welcome.gif`, 412×915, 25 fps, 6.0 s) of the launch and the home screen, the agent
  section's wide picture is the drawer opening and a question being answered (`assets/img/coradian-flow.gif`, 412×915,
  25 fps, 8.9 s), and `assets/img/coradian-chat.webp` is a still of the same conversation. Both GIFs are drawn in the
  app's English strings (`Strings.kt`, the `EN` table); the still is Korean. They are measured from the Compose sources —
  the 108dp, 1.05dp welcome tesseract turning at the 0.26 rad/s idle drift, the welcome line typed at 28 ms a character,
  the drawer's grip handles, the 26dp `Thinking` / 22dp `Answering` marks in the conversation. All three predate the `Fast`
  capsule, or do not show it, which the page says. Nothing on the page shows a graph: there is no graph screen
- `coradian/index.html` renders are generated by `coradian_preview_v11/render_v112.py` (the still) and
  `coradian_preview_v11/og_v1112.py` (the 1200×630 card); the two GIFs are rendered from the same measurements by
  `handoffs/🎬-coradian-상세-페이지-gif-제작-반영/render_v119.py` with `make_welcome.py` and `make_flow.py`, then encoded
  with ffmpeg at 412×915. The images have version-neutral names (`coradian-welcome.gif`, `coradian-flow.gif`,
  `coradian-chat.webp`), so a new render replaces a file instead of adding a version to the folder
- ShadowCore `v1.0.2` (versionCode 3, versionName `1.0.2`), `shadowcore-v1.0.2-arm64-release.apk`,
  34,396,843 bytes, SHA-256 `ab606fbafc587cd95838268ff58243d822ef1327c79bbc851fdb23e8a72488c4`,
  signer certificate SHA-256 `0bcfdef6741d10c6eedf17240f78f8bfad44c0351bd7f96db3196df223cfcaa2`
  (`CN=CoreJBH, OU=ShadowCore, O=CoreJBH, L=Gumi, ST=Gyeongsangbuk-do, C=KR`, RSA 4096, the same key as
  v1.0.0 and v1.0.1), `arm64-v8a`, Android 8.0+ (API 26), `MINER_ABI v3`; `libxmrig.so` is 8,302,832 bytes
  (SHA-256 `f8eb87f7bbe2e82640585d13fe5e49773af8873af717a8e6e295ae32868b15c4`), and the build carries 196 unit
  tests with 0 lint errors; the page, the homepage tile and the egg teaser (both in `assets/js/site.js`) must
  carry the same asset name and hash
- TransAct `v0.7.3` (versionCode 26), `transact-v0.7.3-vc26.apk`, 230,175 bytes,
  SHA-256 `7bf75d419d3c30a7d426c94c0850ec0baa47ac176d692193ee337f0ffbe8bbf8`,
  signer certificate SHA-256 `888a76ed67b3def1ffdf815e5274848bc2f9de9cdf1a8c94b8d8fb29e68d1bc2`
  (`CN=CleanSwap, O=CoreJBH, C=KR`, the same release key as every 0.7.x build, so it updates
  an installed 0.7.2), Android 7.0+ (API 24); `/transact/` publishes that hash and the homepage
  card must carry the same asset name. v0.7.3 is the Phase 1 mainnet guardrail: Sepolia is still
  the default chain, Arbitrum One is reached only through a risk sheet whose button stays dark
  until it is ticked, a slim `MAINNET — UNAUDITED CONTRACT · REAL FUNDS AT RISK` strip stands on
  every screen while One is selected, and the network switch is held while a wallet swap runs
- ZeroWallet `v1.3.1` (versionCode 26), `zerowallet-v1.3.1-vc26.apk`, 47,632,251 bytes,
  SHA-256 `a1b8d66c49ee3305f018a935c71ec1ec05fbb93447e205084eee9a8bde453e2d`,
  signer certificate SHA-256 `64:58:AE:51:18:0A:19:F0:8F:FB:C0:42:2F:DC:49:BC:DB:63:66:F1:32:E5:12:DC:79:D9:C7:D6:78:8F:3B:A7`
  (the release key every build since 1.2.0 is signed with, so it updates an installed 1.3.0 in place),
  `com.corejbh.zerowallet`, Android 8.0+ (API 26), `arm64-v8a` and `armeabi-v7a`; **413 unit tests, 0 lint errors (7 warnings)**.
  `/zerowallet/` publishes that hash and the homepage card must carry the same asset name and version
- **`/zerowallet/` carries no patch log**, for the same reason `/coradian/` does not: the page says what the wallet is at
  the shipped version — the node store sealed into `<chain>.zwsealed` while the node is stopped, the automatic channel
  backups with their six-badge card and `Test backup`, the six-step restore sheet — and never a per-version chronicle
- the node store key (`NodeStoreKeys`) is a second Keystore key, `setUserAuthenticationRequired(false)` on purpose, and
  the page, the Settings screen and `docs/at-rest.md` all say the same thing about what it does and does not cover
