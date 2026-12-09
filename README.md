# CoreJBH.github.io

Static site for **CoreJBH**, **PocketCore**, **Coradian**, **Hashes** and **ShadowCore**, served by GitHub Pages at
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
coradian/index.html            Coradian landing page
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

The home page names six in PascalCase — PocketCore, ZeroWallet, TransAct,
NodePulse, Hashes and Coradian — and shows the version each one ships. ShadowCore is the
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
| PocketCore | v1.4.1-vc32 | <https://github.com/CoreJBH/pocketcore/releases/latest> |
| Coradian | v1.1.11 | <https://github.com/CoreJBH/coradian/releases/tag/v1.1.11> |
| Hashes | v1.0.2 | <https://github.com/CoreJBH/hashes/releases/latest> |
| ShadowCore | v1.0.1 | <https://github.com/CoreJBH/shadowcore/releases/tag/v1.0.1> |
| ZeroWallet | v1.2.3 | <https://github.com/CoreJBH/zerowallet/releases/latest> |
| TransAct | v0.7.1 | <https://github.com/CoreJBH/transact/releases/tag/v0.7.1> |
| NodePulse | v1.2.2 | <https://github.com/CoreJBH/nodepulse/releases/tag/v1.2.2> |

PocketCore's card downloads the APK straight from
`releases/latest/download/pocketcore-v1.4.1-vc32.apk`; the Hashes page uses
the same shape, `releases/latest/download/hashes-v1.0.2-arm64-release.apk`. ShadowCore's
two links point at the tag instead, `releases/download/v1.0.1/shadowcore-v1.0.1-arm64-release.apk`,
because the page publishes the SHA-256 of that exact file. TransAct's card points at the
versioned asset too, `releases/download/v0.7.1/transact-v0.7.1-release.apk`, because v0.7.0
renamed the asset - `releases/latest/download/cleanswap.apk` no longer resolves.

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
- Coradian `v1.1.11` (versionCode 13, versionName `1.1.11`), `coradian-v1.1.11.apk`, 8,010,512 bytes,
  SHA-256 `0ee0f88ac21cfc36be7c327645f420493cc8ab6a5ba9c83bcfb7826d9892d40f`,
  signer certificate SHA-256 `1a5e1aec517513901bbee5683f7ae4bc500ca7e3567c95bf9eacdfa8a6d59e6e`
  (`CN=Coradian, O=Coradian, C=KR`, RSA 4096, APK Signature Scheme v2, the same key as v1.0.0 and v1.1.0–v1.1.10), `com.corejbh.coradian`,
  Android 8.0+ (API 26), built against API 36, `arm64-v8a` only (llama.cpp 1.1.1 CPU only and whisper.cpp vendored under
  `app/src/main/cpp`); **296 unit tests, 0 lint errors (25 warnings)**. v1.1.11 is the splash mark: `drawAppMark()` read
  the vector's `M36,25` as the back card's left edge when it is the start of the top-left corner arc, so the card was drawn
  34 wide instead of 40 and the six-unit strip behind the front card — the layered look itself — was gone; the mark was also
  centred on the gap's `44.4 × 60.2` rectangle instead of on what the shapes paint. The shapes and the box are named
  constants on `AppMark` now (back `30–70 × 25–75 r6`, gap `35.8–80.2 × 30.8–85.2 r7`, front `38–78 × 33–83 r6`, box
  `30–78 × 25–83` = `48 × 58`, `ASPECT 48/58`, the launcher icon's own ratio), `AppMark.frame(width, height)` is the
  placement as a pure function, and nine `ui/AppMarkTest.kt` tests hold the box, the aspect and the centring; at the
  splash's 132 dp the box is 109.2 dp wide (218 px at 2x, 195 before) and the full 132 dp tall (128.8 before). Nothing
  native changed — the APK is the same 8,010,512 bytes as v1.1.10 with the identical `libcoradian_llama.so` and
  `libcoradian_whisper.so`, and the dex and the manifest's version fields are the only entries that differ — and the
  splash fix was **not looked at on an arm64 phone
  either** (no device or emulator was available), so it is held by the code and the nine tests and drawn from those
  numbers; `/coradian/` says so under Limits. v1.1.10 stands under it: the chat bar's `Fast` switch:
  `fast_mode` in `coradian.settings`, default `false`, remembered across restarts; a 26 dp capsule (48 dp touch box)
  beside the sidebar mark, composed only while `AI ON`, with the `Glyph.BOLT` glyph at 11 dp; on, `FAST_MAX_NEW_TOKENS = 384`
  (from 1024), one `FAST MODE: answer in one or two short sentences…` prompt line, vault excerpt budgets `1200 / 600 / 0`
  (from `3000 / 1600 / 800 / 0`), tool-result reserve 280 (from 400), `webAllowed = webEnabled && !fast` so `web_search`
  refuses for that turn while the Settings `Web` switch is untouched, and `FAST_CPU_THREADS_MAX = 6` against the default
  `CPU_THREADS_MAX = 4`, pushed into the loaded context with `nativeSetThreads` → `llama_set_n_threads` (a no-op while a
  generation owns the context); the JNI ABI marker is **6** (v1.1.9: 5). The release notes say the toggle was **not tapped
  on an arm64 device** and that no speed number is claimed — Fast is a trade (six threads is the heat v1.1.9 warned
  about), so `/coradian/` says both. v1.1.9's change stands under it: the Vulkan backend was removed after it lost its
  measurement on a Galaxy device — slower than the CPU, a stuttering UI, a warm phone, and broken tokens on a driver path
  that went wrong. `CORADIAN_VULKAN` is deleted from `llama-jni/CMakeLists.txt` and `GGML_VULKAN` is forced `OFF` (a v1.1.8
  build directory still carries `GGML_VULKAN:BOOL=ON` in its CMake cache, which a default would let win), `third_party/`
  (18 MB of Vulkan and SPIR-V headers) is removed, so the build no longer needs `glslc` or a host C++ compiler for ggml's
  shaders; `nativeGpuDevice()` and `ensure_vulkan_safe_math()` are gone, `nativeLoad()` no longer takes a layer count and
  pins `mparams.n_gpu_layers = 0` with an explicit CPU-only device list, and the settings screen, its toggle, the `gpuEnabled`
  preference and the six GPU strings are removed in all three languages. The `try`/`catch` around load, generate and free,
  `BusyGuard`, `SamplerGuard`, `ThinkingMode`/`ThinkFilter`, the three-round tool loop and the
  `DECODE_FAILED` / `CONTEXT_FULL` markers stay: a C++ exception crossing JNI still calls `std::terminate()`. The compiled manifest declares one permission,
  `android.permission.INTERNET`, used for a Hugging Face GGUF download and the DuckDuckGo lookup while `Web` is on,
  and `/coradian/` and the home page card must carry this asset name and version
- the APK's `libcoradian_llama.so` is 4,308,096 bytes (v1.1.9: 4,307,152; v1.1.8: 24,624,264) and `libcoradian_whisper.so`
  899,808 bytes, which is why v1.1.9 is 7.64 MB against v1.1.8's 27.01 MB: the Vulkan backend and its build-time compiled
  shaders no longer travel in the engine library. v1.1.10 rebuilds it with the `nativeSetThreads` symbol (SHA-256
  `b86f8761ec3ace8db19149c71275ed9ebe2d5f5b7f69533831e8988d915ec6bc`) and still ships the same whisper library, and the
  APK is 8,010,512 bytes again. v1.1.11 leaves both libraries and the APK byte count identical to v1.1.10 — its release
  APK carries the same `libcoradian_llama.so` hash, and the dex and the manifest's version fields are the only entries that
  differ. The page's facts block, its native-library note and the install section all carry these sizes
- the `/coradian/` pictures are **layout renders, not device captures**: the hero is an animated render
  (`coradian-v1.1.9-welcome.gif`, 412×915, 25 fps, 6.0 s) of the launch and the home screen, the drawer section's
  picture is one of the drawer opening and a question being answered (`coradian-v1.1.9-flow.gif`, 412×915, 25 fps,
  8.9 s), and `coradian-v1.1-chat.webp` stays a still of the same conversation. Both GIFs are drawn in the app's
  English strings (`Strings.kt`, the `EN` table); the still is Korean. They are measured from the Compose
  sources — unchanged through v1.1.9 — the 108dp, 1.05dp welcome tesseract turning at the 0.26 rad/s idle drift,
  the welcome line typed at 28ms a character, the top bar's `↻` present only once a conversation exists, the input
  pill without the Web switch, the drawer's grip handles and its five footer glyphs, the 26dp `Thinking` /
  22dp `Answering` marks in the conversation — and the page says so under the images. All three predate v1.1.10's
  `Fast` capsule in the chat bar and do not show it, which `/coradian/` says as well. v1.1.11 adds one picture,
  `assets/img/coradian-v1.1.11-splash.png` (1038 × 716): the splash mark before and after, rendered from
  `drawAppMark()`'s numbers on both sides at 412 × 915 dp / 2x — a render, not a capture — while the launch GIF's mark,
  drawn from the launcher vector in a 50.2 × 60.2 box, matches neither build exactly, which the page says too. Nothing
  on the page shows a graph: v1.1.1 removed the graph screen
- `coradian/index.html` renders are generated by `coradian_preview_v11/render_v112.py` (the still) and
  `coradian_preview_v11/og_v1111.py` (the 1200×630 card, with the mark drawn from `AppMark`'s own numbers), both writing
  straight into `assets/img/`; the v1.1.11 before/after figure is `coradian_v1111_preview/render_site_mark.py`, which
  imports `render_mark.py` for the two splash renders; the two GIFs are
  rendered from the same measurements by `handoffs/🎬-coradian-상세-페이지-gif-제작-반영/render_v119.py` with
  `make_welcome.py` and `make_flow.py`, then encoded with ffmpeg at 412×915
- ShadowCore `v1.0.1` (versionCode 2, versionName `1.0.1`), `shadowcore-v1.0.1-arm64-release.apk`,
  34,379,511 bytes, SHA-256 `94f1345df9f68216d251f9d00fe85b2c66e46cb470817226992b0ecd155fea60`,
  signer certificate SHA-256 `0bcfdef6741d10c6eedf17240f78f8bfad44c0351bd7f96db3196df223cfcaa2`
  (`CN=CoreJBH, OU=ShadowCore, RSA 4096`, the same key as v1.0.0), `arm64-v8a`, Android 8.0+ (API 26);
  the page, the homepage tile and the egg teaser (both in `assets/js/site.js`) must carry the same
  asset name and hash
- TransAct `v0.7.1` (versionCode 24), `transact-v0.7.1-release.apk`, 223,251 bytes,
  SHA-256 `7b86ec1617859e90cdc4d7bc35588553a60dd6135799fe60d7de75c73649f925`,
  signer certificate SHA-256 `888a76ed67b3def1ffdf815e5274848bc2f9de9cdf1a8c94b8d8fb29e68d1bc2`
  (`CN=CleanSwap, O=CoreJBH, C=KR`, the same release key as v0.6.13 and v0.7.0, so it updates
  an installed 0.7.0), Android 7.0+ (API 24); `/transact/` publishes that hash and the homepage
  card must carry the same asset name
