# Auralis / Platinum edition · design baseline
26 November 2026 · Plan recorded before implementation

## Reference study
Both supplied images use a central vehicle on an illuminated oval stage, a cool gray canvas, floating white cards, a compact horizontal pill navigation, dark controls and tiny lime markers. Their retail facts and branded vehicles are not the Auralis product. We adapt the visual hierarchy, not those claims or assets.

## Shared theme
- Canvas #F3F4F6; raised surface #FFFFFF; recessed panel #E9ECEF.
- Main text / controls #151719; secondary text #646B73; borders #DCE0E4.
- Brand lime #DFFF6C on graphite or with graphite text. Never use lime text on white.
- Healthy #17754B, attention #9B5A12, urgent #B42332, unknown #6D747C, simulation #6454A4. Always show a word or icon alongside color.
- Manrope UI type, 16 px body and 14 px regular labels. Clear focus, keyboard operation, 44 px touch targets, reduced motion.
- Soft shadows, 20–28 px corners, restrained glass surfaces with solid readable content. White backgrounds throughout.

## Website plan
Keep the existing React routes, asset AUR-001, KIT-EV-01/r2, history and model logic. Desktop uses a top masthead (Monitor, Protect, History, Care, What if) plus More for all supporting routes. Mobile keeps bottom navigation and a complete drawer. Overview becomes an automotive studio: title and current status; large original graphite EV on a light stage; separate battery/range, locks, kit-power and care cards. Component inspection retains Exterior, Inside and Digital views with identical IDs. Care, Workshop and What if remain one evidence-to-scenario journey. Settings, Help, Garage, Setup, Devices and model lifecycle receive the same style.

## Model and data rules
Original procedural EV geometry is retained; no Lamborghini or film vehicle is copied. Improve materials and replace the painter-order SVG fallback with a depth-buffered software renderer. A 3D render never supplies a missing sensor. Report lock position separately from closure; no actuator commands. Keep generated-data labels, original historical gaps, asset-scoped models, range rejection and model gates. Heat load remains a synthetic nominal input; no new field-accuracy claims. Offline, QR, cloud and scheduling production limits remain explicit.

## Presentation plan
Use the actual reveal.js library with locally bundled assets, not an imitation slideshow. Story arc: owner problem → twin idea → editions → signals/hardware/power → offline/history → product walkthrough → diagnosis/what-if → validation/MLOps → service/business → delivery and team decisions. Use progressive fragments, Auto-Animate, vector architectures, a live parameter comparison, 3D view switching and complete speaker notes. Keep slide text brief; notes carry the explanation. Add contents navigation, keyboard/touch, notes/study mode and reduced-motion support.

## Documentation plan
Retain the comprehensive existing explanation and source register. Replace palette and every website capture, correct navigation and renderer descriptions, add the design baseline and reveal.js usage. Make demo evidence, proposed targets and production gaps explicit. Include editable generation source in the handoff so future screenshots can be regenerated.

## Delivery and acceptance
Deliver the runnable React folder, standalone reveal.js folder with source and bundled dependencies, revised PDF, shared design plan, README and a complete bundle. Verify production build, existing model/geometry tests, all routes, desktop/mobile layouts, three car views, replay, comparison and training controls. Review all slides for fit and navigation, render all PDF pages and inspect final layout. No deployment or vehicle connection is needed for this downloadable-project handoff.
