# Axle Lab — independent rear suspension

An educational interactive simulator of a double-wishbone rear axle with gas coilovers. The 3D scene, plots and physics run entirely in the browser. The model is illustrative, not a validated vehicle design or engineering safety tool.

## Run locally

From this directory, run:

```sh
python -m http.server 8000
```

The `-m` option runs Python's built-in `http.server` module; `8000` selects its HTTP port. Open http://localhost:8000/. A local server is needed for browser ES modules; no npm install is required.

## GitHub Pages

1. Create a public repository named `axle-lab` under `MarekBabala`.
2. Commit the contents of this directory (not the containing directory) to the `main` branch.
3. In Settings → Pages, select **Deploy from a branch**, **main**, and **/(root)**. Save.
4. GitHub automatically redeploys after commits; the intended URL is https://marekbabala.github.io/axle-lab/.

The empty .nojekyll file serves the site as ordinary static files. Paths are relative so the app works from a GitHub Pages subdirectory.

## Source layout

- index.html — interface markup.
- css/style.css — layout and styles.
- js/physics.js — readable equations, defaults, road profile, state integration.
- js/simulator.js — original bundled Three.js renderer, scene geometry, interaction and plot; retained rather than risk breaking the current model.
- tests/physics.test.js — Node's built-in tests. Run `npm test` or `node --test tests/physics.test.js` with a current Node.js version.

## Licenses

Three.js is MIT licensed; its original attribution and terms are in THIRD_PARTY_LICENSES.txt and the JavaScript bundle. A project-wide license for the remaining original code should be selected by the repository owner before inviting reuse or contributions.
