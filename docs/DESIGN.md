# Auralis design direction

## Brand and information hierarchy

Auralis is a working name. Olive is the example vehicle, an original compact EV demonstrator. The experience is designed around calm reassurance and a clear next step: where the car is, what it reports, what needs attention, and what history supports the decision.

Warm white surfaces, deep teal type and controls, muted olive details, and restrained amber care states. The 3D car is the focal point of the owner overview. Secondary explanations remain outside the model. Three modes reuse one identity and geometry rather than creating unrelated twins.

Manrope is bundled locally. Lucide icons provide a consistent vector vocabulary. Original SVG illustrations cover parked location, the learning cycle and the blueprint. Motion is limited to a slow orbit, a location pulse, a walking-line preview and interaction feedback; `prefers-reduced-motion` disables it.

Owners see plain-language care items. Mechanics get aligned traces, rule-based hypotheses, assumed inputs, same-car predictions and model evidence. All modes show a generated-data label. Gray means unmonitored, not healthy. Lock readings are not action buttons.

Desktop uses a compact sidebar. Phones use a fixed bottom bar, a complete More drawer, one-column panels, larger form inputs and stacked comparison results. The responsive harness provides exact iframe viewport widths for review without browser extensions.

## Research references

Reviewed public references on 11 November 2026:

- [Dribbble — EV Smart Car Dashboard & Control App UI, Diponkar Kabiraj](https://dribbble.com/shots/27237321-EV-Smart-Car-Dashboard-Control-App-UI): a vehicle-centered hierarchy, spacious cards and restrained green accents. Our product omits remote controls entirely.
- [Dribbble — electric car dashboard collection](https://dribbble.com/search/electric-car-dashboard): compared information density, 3D focal areas and companion-dashboard compositions.
- [Behance — BYD Smart EV Companion App UI/UX Design](https://www.behance.net/gallery/251105717/BYD-Smart-EV-Companion-App-UIUX-Design): reviewed companion-app task organization. Its dark direction was not adopted.
- [Prototypr — Vehicle Dashboard, light version](https://prototypr.io/inspiration/vehicle-dashboard-light-version): reviewed a light companion-dashboard reference.
- [Three.js documentation](https://threejs.org/docs/): renderer, geometry, controls and glTF implementation reference.
- [Vite guide](https://vite.dev/guide/): local development and static build workflow.

These are inspiration and implementation references, not bundled assets. All layout, CSS, car geometry, illustrations and generated data in this project were authored for this delivery. No third-party UI screenshot, logo, car CAD or photo is reused.

## Next design work for production

Validate terminology and readable sizing with real owners and mechanics; perform assistive-technology and contrast audits; implement Arabic/RTL localization; optimize the geometry for low-powered phones; introduce verified OEM vehicle catalogs; test installation, local connection and consent with physical devices. Production security, consent and accessibility requirements need validation beyond this demonstration.
