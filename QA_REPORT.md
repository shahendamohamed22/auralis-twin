# Auralis Platinum • verification record

Edition 3.0, 26 November 2026. This records the checks actually performed, and their limits.

## Automated checks

- React production build: passed with pinned package-lock dependencies.
- React model, data, rule and geometry tests: 15 passed.
- reveal.js presentation tests: 6 passed, including numerical comparison, range/asset refusal, chronological split, candidate gates, complete study content and bundled runtime dependencies.
- Three GLB exports regenerated from the current graphite vehicle geometry.
- PDF: 44 pages, explicit layout overflow guard passed; rendered page contact sheets and representative detailed pages visually reviewed.

## Browser observations

| Area | Result |
| --- | --- |
| Desktop website | Overview and supporting car, protection, history, care, workshop, simulation, learning, kit, garage, setup, settings and help routes rendered without application error. Reviewed routes had no horizontal overflow. |
| Narrow owner layout | 360-pixel outer review frame rendered the stacked car-first layout without horizontal overflow. |
| Phone routes | All 12 supporting routes were checked in a 390-pixel outer frame; document scroll width equaled client width. The browser's scrollbar reduces usable content width. |
| Three views | Exterior, Inside and Digital switched with the same component model and identity. Software rendering preserved occlusion. |
| History gap | Keyboard scrubbing to 10:23 showed no recorded vehicle state and unavailable values; the UI did not fabricate missing geometry or readings. |
| Simulation | The default repair comparison produced 45.3 °C versus 44.5 °C after five minutes, about 0.81 °C lower. |
| Personal learning | Next data cycle generated 62 sessions, fitted and promoted v2; selecting the retained v1 restored it and recorded the choice. |
| Presentation | All 36 scenes opened; heading, visual and takeaway bounds stayed within their slide. Actual website screenshot scenes, progressive card reveals and Study notes were visually checked. |
| Presentation range guard | The 100 L/min teaching example was refused; the existing valid comparison remained unchanged. |
| Runtime | No application exception was observed. Browser-extension metadata errors were unrelated to the delivered code. |

## Limits

The review browser used the CPU software renderer because WebGL was unavailable. GPU rendering compiles but needs a real-device visual/performance check. This is not Safari/iOS/Android certification or a formal accessibility audit. Mobile slide presentations are best viewed landscape; the website itself supports portrait layouts.

The prototype has generated readings and browser-local state. Real sensors, CAN/TCU/BMS access, cellular alerts, SD recovery, production authorization, cloud scheduling and field accuracy are integration work. Passing synthetic-data tests is not evidence of repair effectiveness or automotive readiness.

Static GLB exports are supplied for handoff. Interactive modes, component health, transparent overlays and view-specific effects are defined by the browser scene source; third-party viewers can render glTF materials differently.
