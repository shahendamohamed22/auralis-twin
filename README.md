# Auralis Platinum — edition 3.0

A complete, light-theme React presentation of the revised EV digital-twin product. Designed for car owners on phones and desktops, with an additional mechanic workspace. All readings and locations are generated. This is a working local UX and modeling demonstration, not a connected automotive system.

## Start here

Install **Node.js 24 LTS** (minimum 22.12) and open a terminal in this folder.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. No account, API key, database, paid 3D asset, external font service, or cloud subscription is required. Dependencies are downloaded once by `npm ci`; all runtime assets are local.

For a built presentation:

```sh
npm run build
npm run preview
```

Or serve the included `dist/` using any static web server. For example, `python -m http.server 8080 --directory dist`, then open `http://localhost:8080`. Do not double-click `index.html`: ES modules need an HTTP server. Hash navigation supports direct links such as `/#simulation` on simple static hosting.

Windows: `start-windows.cmd` installs dependencies if needed and launches Vite. macOS/Linux: `bash start.sh` does the same. Those scripts do not install Node itself.

## A five-minute presentation

1. **Overview:** meet Olive, the Auralis One demonstration vehicle. The persistent demo label identifies generated data.
2. **My car:** switch **Exterior / Inside / Digital**. Drag to orbit, zoom, reset, and select Cooling or Independent power from the accessible component list. The same component IDs and geometry back all modes.
3. **Protection:** inspect four lock-position readings, closure state, parked location and independent power reserve. Find my car shows an illustrative walking preview. There are no lock or unlock commands.
4. **History:** search/filter events, select the cooling event, play/pause the morning replay and scrub to the missing-data interval at 10:23–10:24. Export the filtered CSV.
5. **Care → Open mechanic view:** review aligned evidence and possible causes. Select **Test this explanation** to transfer a hypothesis to What if.
6. **What if:** compare restoring flow with the recorded condition. Change inputs, rerun, save and reopen a comparison. Try flow `100` to see the range guard. Nothing changes the physical car.
7. **My car’s model:** choose daily/weekly checks, run **Demo: next data cycle**, inspect the candidate and the model card, and select an older validated version to roll back.
8. **My kit:** simulate connected/local/disconnected states. A local-only device cannot upload until cloud backhaul returns.
9. **Garage → Connect a kit:** use `AUR-001-DEMO`, complete the installation checklist and finish the guided claim preview.
10. **Settings:** export the complete demo, change notification preferences or reset browser-local changes before presenting again.

Use the sliders icon in the top bar to demonstrate normal readings, cooling attention, a rear door that is closed but unlocked, movement, and a missing flow sensor. On phones, **More** opens the complete navigation. Owner/mechanic switching is also available in Settings.

## What is implemented

- 14 routes: overview, car, protection, history, care, workshop, simulation, learning, garage, devices, setup, settings, help and introduction.
- Showroom-style horizontal desktop navigation and a phone bottom-navigation shell; a local responsive review page at `/responsive-check.html` with 360, 390, 768 and 1280 pixel viewports.
- Original procedural 3D vehicle with battery, motor, inverter, cooling loop, doors/locks, GNSS, IMU, gateway, backup supply and wheels. No downloaded car model or third-party car brand assets.
- Three.js WebGL rendering; automatic CPU depth-buffer rendering fallback using the same 3D geometry when WebGL is unavailable. The fallback uses the same original geometry, proper depth occlusion, rotation, selection and simplified lighting.
- Original animated SVG parking map and learning illustration, reduced-motion CSS, accessible component buttons, visible focus, skip link, text status alongside colors, form labels and text errors.
- Generated sessions, deterministic replay, explicit gaps, local service notes, saved scenarios, model registry, notification preferences and settings persistence.
- Actual local regression fitting, chronological validation, candidate promotion policy, manual version selection and bounded five-minute thermal predictions.
- Browser-local daily/weekly schedule checks while the app is open; a **next data cycle** button adds two synthetic sessions immediately.

## What is deliberately a demo boundary

- No real car, CAN/TCU/BMS connection, GPS fix, SD-card upload, independent supply measurement, cellular backhaul or push notification service is connected.
- Camera QR scanning, account sign-in, ownership verification and backend authorization are not implemented. The activation code and role selector demonstrate UX only.
- The map and walking line are original illustrations, not navigation or real-time mapping.
- The browser cannot guarantee unattended scheduling after closing. Production MLOps needs a durable server scheduler, workers, artifact store and telemetry ingestion.
- Training data is synthetic. Passing these tests does not establish real-vehicle accuracy, true battery SOH, fault-cause certainty, battery aging, theft detection reliability or remaining useful life.
- Only a bounded thermal subsystem model exists. A repair comparison guides inspection; it does not prove the cause or that a repair will succeed.
- No service worker is included. Local-device and offline-buffer screens simulate the product contract; first-load offline web caching and actual local device access require integration.
- The current interface is English. Full Arabic/RTL localization is a documented next implementation task, not a fake language toggle.

## Data and modeling

`src/lib/data.js` deterministically generates 60 complete sessions of 90 ten-second thermal samples for `AUR-001 / KIT-EV-01 r2`. A seeded generator makes the fixture reproducible. Next data cycle extends the same sequence. A separate generated morning trace drives event replay.

`src/lib/model.js` fits a regularized linear temperature-step model using heat load, flow × temperature difference, temperature-to-ambient difference and an intercept. The first 70% of whole sessions train the model; later sessions are held out. Validation rolls forward 30 steps (five minutes) rather than randomly splitting neighboring samples. Metrics report mean absolute error across that horizon.

For promotion, the challenger must pass the absolute error and persistence-baseline gates. Both the challenger and previous champion are evaluated on the **same new holdout sessions**, and the challenger must not regress by more than 5%. These are demonstration policies, not certified automotive acceptance thresholds. A failed candidate stays inactive. Manual version selection is a presentation of review/rollback; production should enforce reviewer permissions and audit policy.

Model versions retain asset/configuration, training/test session IDs, recipe, coefficients, date range, validation metrics and reference champion. Synthetic records are explicitly tagged. Raw input data and manual scenario assumptions are never replaced with predicted measurements. The current repair reference is flow 2.2 L/min, load 3.2 kW, ambient 28 °C and inlet 29 °C, with an equal selected starting temperature for both trajectories.

Browser data uses `localStorage` under `auralis-demo-v2`. It is not secure storage. Avoid using real VINs, locations or personal records in this demo. Export or reset from Settings. New installs start from clean fixtures; browser QA changes are not shipped.

## Project map

```text
src/
  App.jsx                    Routes, state, demo scenarios, training orchestration
  styles.css                 Desktop/tablet system, motion, shared components
  styles-mobile.css          Phone-specific overrides
  components/
    CarScene.jsx             WebGL/SVG lifecycle, orbit, raycast, resize, cleanup
    VehicleView.jsx          Three-mode control and accessible component picker
    UI.jsx                   Shared controls, SVG charts, illustrative map
  lib/
    car-model.js             Original editable 3D geometry and component IDs
    data.js                  Deterministic fixtures and export helpers
    model.js                 Fit, validation, scenario and diagnostic rules
    store.js                 Local state defaults and persistence
  pages/                     Owner, mechanic/model and system screens
public/
  models/                    Three exported GLB presentations
  responsive-check.html      Manual responsive-review harness
  blueprint-art.svg          Original vector blueprint illustration
scripts/export-models.mjs    Rebuild the GLB deliverables from the same source
scripts/generate-data.mjs    Rebuild the inspectable fixture JSON
fixtures/                    Generated training data and initial model card
tests/                      Node tests for model contracts and 3D identities
docs/                       Current PDF guide, design plan, integration contract, QA notes
dist/                       Production build for static serving
```

## 3D handoff

The main source is `src/lib/car-model.js`. Coordinates are meters, Y up, +X front. All meshes use `userData.componentId`; the stable IDs match `components` in `data.js`. The model is an original illustrative compact EV kit, not manufacturer CAD. The frontend generates it at runtime to make selection and sensor states easy to edit.

The exported versions are available at `public/models/auralis-one-exterior.glb`, `auralis-one-components.glb` and `auralis-one-digital.glb`. Import them into a compatible glTF viewer or Blender for inspection. Line rendering in the digital GLB can vary by viewer; the runtime source remains authoritative.

```sh
npm run export:models
npm run generate:data
```

WebGL uses environmental lighting; the vector fallback uses the same geometry with simpler direct lighting and no GPU effects. CPU-vector rendering is useful for restricted machines, but can be slower during rotation. Low-powered production devices should use optimized geometry or a 2D mode.

## Verification

```sh
npm test
npm run build
```

Tests cover geometry identities/bounds, reproducible sessions, chronological separation, fitting versus baseline, same-car/bounds guards, candidate gating, missing-sensor diagnosis, replay gaps, schedule intervals and same-cohort comparison. See `docs/QA.md` for actual browser checks and limits. Tests are not evidence of production safety or field prediction quality.

## Dependencies and assets

React and React DOM, Vite, Three.js, Lucide React icons and locally bundled Manrope fonts. Exact versions are locked in `package-lock.json`. No API secrets are included. See `THIRD_PARTY_NOTICES.md` and the design reference for licenses and inspiration links.

The UI was researched against public Dribbble and Behance vehicle-companion work, then designed and implemented originally. No third-party screenshots, proprietary UI layouts or car meshes are bundled.

## Platinum design edition (26 November 2026)

The design direction adapts the supplied automotive showroom references: platinum canvas, white floating cards, graphite car and black active navigation, with a restrained lime accent. It uses an original EV, not a branded sports car. Health keeps its own text and semantic colors.

Desktop: Monitor, Protect, History, Care and What if are primary. **More** contains My car, Garage, My car’s model, Workshop, My kit, setup, preferences, help and the presentation. Mobile retains bottom navigation and an expandable menu. The full design decisions are in `DESIGN_PLAN.md`.

The 36-scene reveal.js presentation is bundled at `/presentation/index.html`. Use its Next button or arrow keys, Contents, and Study notes. The deck runs from the same Vite/static server; all fonts and libraries are bundled. It is also delivered as a separate project with its own README.

`QA_REPORT.md` records automated tests, observed UI checks and the remaining integration boundaries. The documentation PDF accompanies the full edition bundle.
