# Auralis Platinum • project briefing

36 scenes built with **reveal.js 6.0.2**, the requested presentation library. The original graphite EV, platinum surfaces, lime details, diagrams and motion match the React website. This is a team learning presentation, with concise slides and detailed notes. All product data is generated or explicitly illustrative.

## Launch

Install Node.js 24 LTS (minimum 22.12 for the companion React project). In this folder:

```sh
npm start
```

Open **http://localhost:4174**. No `npm install` is required: reveal.js, Three.js and Manrope are bundled locally. Any static HTTP server also works. Do not open `index.html` using `file://` because browsers restrict ES modules.

The React website includes this presentation at `/presentation/index.html` and under **More → Project presentation**.

## Present and study

- Next / Previous or arrow keys: advance through slides and staged fragments. Some slides reveal cards progressively; keep advancing to see all details.
- Contents: jump to any scene. Chapter buttons: start one of the five acts.
- Study notes or **N**: open the full plain-language explanation and relevant sources. Escape closes a dialog.
- **S**: reveal.js speaker view; allow the browser's local popup if needed. Escape also opens the slide overview when no dialog is open.
- Reduce motion: remove animated transitions. The operating system's reduced-motion preference is respected initially.
- Last scene: click each question to reveal its answer; download the complete Markdown study guide.
- Phone: landscape is recommended for the slide canvas. Study notes are scrollable; the companion website is designed for portrait phone use.

## Story arc

1. **Understand (01–07):** the problem, customer jobs, asset identity, precedents and three editions.
2. **Observe (08–15):** read-only protection, independent reserve, EV systems, measurement limits, rig, zone network, offline history.
3. **Reason (16–24):** quality, patterns, competing causes, supported scenarios, the fitted thermal model, validation, MLOps and outcomes.
4. **Experience (25–28):** actual Platinum website captures, interactive Exterior / Components / Digital views, mobile and role boundaries.
5. **Deliver (29–36):** team architecture, verification stages, dated supplier subtotal, trust, economics, roadmap, acceptance and understanding checks.

## Interactions worth presenting

- Scene 8: closure and lock position are independent simulated observations.
- Scene 9: change energy and draw; see why a 24 Wh × 80% / 0.30 W assumption gives 64 hours, below the 72-hour target.
- Scene 14: disconnect, retain seven illustrative records, reconnect, wait for acknowledgment.
- Scene 15: scrub the separate teaching trace to 10:46–10:47; the gap remains unknown. The website's recorded example uses 10:23–10:24.
- Scene 19: vary flow and nominal heat load. The default synthetic fit predicts 45.32 °C versus 44.51 °C. Try an unsupported value to see refusal. Nominal kW is a generated input, not calibrated physical power.
- Scenes 22–23: run a teaching cycle, skip insufficient data, reject/promote/roll back illustrative candidates. These are process demonstrations, not a connected MLOps backend.
- Scene 26: switch the three actual 3D modes and rotate the car.

## Edit

`src/content.js`: titles, narrative, notes and source associations. `src/visuals.js`: vector diagrams and teaching interfaces. `src/main.js`: reveal.js integration and interactions. `src/platinum.css`: current theme; `src/base.css`: shared diagram styling. `src/car-model.js`: original geometry shared with the website. `src/model.js` and `fixture.js`: the same bounded synthetic thermal model. `assets/`: local fonts and actual website screenshots. `vendor/`: pinned libraries and licenses.

Use `npm test` for the model and content integrity checks. The deck itself needs no build. See `QA_REPORT.md` for observed browser checks. Detailed source history and product limitations are in the companion PDF; supplier prices retain their original 11 November 2026 evidence date.

## Scope

A working visual and teaching artifact. No real telemetry, deployed cloud, true background training, physical lock commands, theft guarantee or field-validated repair predictions. The original EV is concept geometry, not engineering CAD or a copy of a third-party sports car.
