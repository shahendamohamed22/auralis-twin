# Verification record

Release: Auralis 2.0.0. Final packaging check: 12 November 2026.

## Reproducible checks

A clean project copy, without node_modules or a build directory, passed:

- `npm ci --no-audit --no-fund` — installed the pinned dependency set.
- `npm test` — 15 tests passed, 0 failed.
- `npm run build` — Vite production build completed successfully.

The included dist directory comes from this clean build. Initial dependency installation needs internet access. A cache-only install was also attempted and correctly required missing packages; the ordinary network install above succeeded.

## Browser checks completed

| Area | Observed result |
| --- | --- |
| Desktop overview | Navigation, local typography, charts, map and vehicle rendered. |
| Phone layouts | 360 and 390 pixel review frames; bottom navigation, More drawer, stacked cards and scenario form worked. The 360 frame had equal body client and scroll widths. |
| Tablet and desktop | 768 and 1280 pixel review frames adapted to sidebar layouts. |
| Three vehicle presentations | Exterior, Inside and Digital switched; original shared geometry remained selectable; zoom and reset worked. |
| Missing measurements | Missing flow displayed an unavailable reading and unknown status; diagnostic rules requested sensor verification. |
| Protection | Rear-left unlocked state remained distinct from door closure. No lock/unlock action exists. Parked location is explicitly illustrative. |
| History | Search empty state, filters, scrubber, CSV export and playback worked. Playback reached the end and stopped. At the two missing minutes, values and reconstructed vehicle state remained unavailable. |
| Care and mechanic | Inspection note saved. Mechanic hypothesis opened the corresponding repair scenario. |
| Scenarios | Comparison produced different thermal trajectories; saving worked; flow 100 was rejected as out of range. |
| Per-car learning | Next data cycle fitted a model from 62 sessions, validated and promoted v2. Selecting the retained v1 rolled back and recorded the action. |
| Connections | Local-only mode refused cloud buffer upload. Reconnecting allowed simulated progress and cleared the demo buffer. |
| Setup | Invalid activation code was rejected. Four installation checks gated continuation. Completing setup produced the ready state. |
| Supporting pages | Garage, Settings, Help and introduction loaded; help accordion expanded. |

No application runtime exception was observed in the reviewed flows. Browser-extension metadata errors were unrelated to the app.

## Limits of this verification

The QA browser did not provide WebGL. Its automatic Three.js SVGRenderer fallback was exercised with the same 3D geometry. The WebGL code compiles but GPU lighting, touch performance and rendering on physical devices require the frontend team's device check. This is responsive browser QA, not a Safari/iOS/Android device certification or formal accessibility audit.

No real telemetry, cloud scheduler, authentication, camera QR claim, push notification, automotive supply, CAN/TCU integration, SD-card upload or production model accuracy was tested. Daily/weekly timing is covered by unit tests; an actual week-long unattended cloud run is outside this local demonstration. The revised product proposal and INTEGRATION.md define that subsequent work.
