# Auralis Platinum — team study guide

Edition 3.0 · 26 November 2026. Companion to the 36-scene reveal.js briefing. Generated demonstrations; proposed hardware and service targets are explicitly distinguished.

## 1. Your car. Understood.

**Understand · One vehicle. A continuous history. Models that earn trust.**

Auralis is a proposed service that links one identified vehicle to its observations, maintenance history and validated models. The goal is to make a useful decision easier: find a parked car, understand an alert, inspect the evidence or test a supported maintenance scenario.

This presentation follows AUR-001, the original Auralis One demonstrator. The car geometry and thermal recipe come from the React project, Platinum edition 3.0. Measurements and model results shown here are generated demonstrations, not readings from an installed vehicle. The same product architecture is intended to move from a protected bench to a carefully scoped vehicle pilot.

Use reveal.js navigation to advance. Open Study notes on any scene for explanations, implementation boundaries and sources. The interactive examples are safe software demonstrations: no action controls a vehicle. Allow about 40–55 minutes with demonstrations and discussion.

---

## 2. A car tells us something. Rarely the whole story.

**Understand · The problem is the missing connection between events.**

Imagine the owner sees a warning after parking. The workshop sees today’s temperature. The manufacturer may see aggregate fleet statistics. None of these views alone necessarily preserves the conditions that led to this vehicle’s issue.

The useful questions span time: Was the cooling flow already falling? Did the temperature rise only under a higher load? Did a sensor stop reporting? What changed at the last service? A dashboard that displays only the latest number loses that context.

This is a product hypothesis, not evidence that every customer lacks telematics. The pilot must compare the proposed workflow with the customer’s existing tools and measure investigation time, false alerts, repeat visits and downtime. Auralis must improve a real decision, not merely produce more data.

---

## 3. Three people. One shared understanding.

**Understand · Owner → peace of mind. Technician → evidence. Company → repeatability.**

The owner needs simple answers: where is the car, are the instrumented doors locked, is the kit still powered, and what needs attention? They should not choose a database engine, compile firmware or interpret raw CAN messages.

The technician needs synchronized traces, component identity, signal quality, plausible causes, service history and a way to compare a supported scenario. The technician records what was actually confirmed, including no fault found. That outcome is more valuable than an unverified prediction.

The manufacturer or fleet needs repeatable onboarding, approved catalogs, deployment visibility and measurable service value. Start commercially with one fleet or manufacturer engineering team, one vehicle family and a service partner. A wide consumer launch before proving installation and support costs would hide the hardest business assumptions.

---

## 4. The twin is the connection.

**Understand · The 3D car is the interface. Identity, history and models make it useful.**

A practical digital twin links a specific asset, its component structure, observations, history and models at a declared update rate and fidelity. A static 3D model is a representation. Some definitions call one-way synchronized monitoring a digital shadow; Auralis explicitly starts as an observational twin.

The asset record connects the physical component, its sensor, units, calibration and timestamp to the correct part of the interface. Historical records preserve how the vehicle behaved. Approved models describe only the behavior for which there is supporting evidence.

The feedback loop ends in a human maintenance decision and a recorded outcome. It is not a control loop for steering, locks, brakes or battery contactors. Read-only scope helps keep the product promise clear while allowing the team to build and validate the information flow.

Sources: [R01](https://www.digitaltwinconsortium.org/initiatives/the-definition-of-a-digital-twin/)

---

## 5. A proven direction. A specific opportunity.

**Understand · Our focus: in-service evidence and learning for one identified car.**

The proposal traces the concept to Michael Grieves’s 2002 product-lifecycle discussion, NASA’s attribution of the term to John Vickers in 2010, and a 2012 NASA paper linking simulation, health monitoring and vehicle history. This does not establish a first commercial inventor or first automotive adopter.

Porsche and CARIAD’s 2021 digital chassis twin is a close example: body acceleration and fleet comparisons supported inspection decisions in Taycan suspension testing. Bosch Battery in the Cloud illustrates battery monitoring and modeling. BMW and NVIDIA’s 2023 Debrecen work concerns virtual factory planning, a different type of twin.

Geotab also shows that basic EV telematics is an existing alternative and that signal availability depends on the vehicle. These precedents support technical feasibility, not demand for our offering or our accuracy. Auralis differentiates through tested catalogs, local operation, visible evidence and continuity between monitoring and the same asset’s models.

Sources: [R02](https://www.tandfonline.com/doi/full/10.12688/digitaltwin.17574.1) · [R03](https://science.nasa.gov/biological-physical/why-does-the-world-and-nasa-need-digital-twins/) · [R04](https://ntrs.nasa.gov/citations/20120008178) · [R05](https://newsroom.porsche.com/en_US/2021/technology/porsche-digital-chassis-twin-26323.html) · [R06](https://www.bosch-mobility.com/en/solutions/software/battery-in-the-cloud/battery-in-the-cloud/) · [R07](https://newsroom.bmwgroup.com/global/bmw-group-at-nvidia-gtc-virtual-production-under-way-in-future-plant-debrecen) · [R08](https://support.geotab.com/help/mygeotab/energy-and-sustainability/energy/electric-vehicle-data-diagnostics-and-api-tools)

---

## 6. Every answer belongs to this car.

**Understand · Changing a device must never merge the histories of two vehicles.**

The vehicle has a persistent asset identity. A catalog identifies the compatible vehicle family, signals, units, component map, hardware revision, calibration, rules and installation requirements. Firmware, sensor and model versions are attached to that lineage.

The printed QR code identifies a kit or asset; it is not a password. A real claim requires authentication, proof of possession, ownership checks and credential provisioning. A device sends data to an authenticated ingestion service, never directly with a database administrator credential.

When a sensor or configuration changes, record the effective date. When hardware moves to another car, close the previous binding and create a new authorized one. Preserve the former history. Models must match the exact asset and configuration; a nice-looking simulation for a different car is not a personal twin.

---

## 7. One platform. Three ways to use it.

**Understand · A TCU connection is an approved input option, not a universal third product.**

Retrofit Monitor is a prepared, enclosed kit for a supported vehicle. Firmware, catalog and visual mapping are ready. The owner claims it, follows the supported installation path, checks signals and monitors. Rich BMS data is available only through a validated connector, not from GPS or a door sensor.

Manufacturer Platform uses approved catalogs and an engineered gateway or authorized TCU integration. Staff choose a tested package, bind the vehicle and run commissioning checks. They select an approved storage policy and tenant destination rather than manually creating a database for every car.

Development Studio lets authorized engineers add sensors, build catalogs and experiment with models in isolated workspaces. Experimental packages need review before production. Existing TCUs differ in access, protocols and permissions; an OEM-approved API or gateway project is required. No edition assumes an arbitrary cable can safely expose every signal.

---

## 8. Protection starts with observation.

**Observe · Monitor and notify. No lock, unlock or immobilizer commands.**

Lock position and door closure are different observations. A closed door may be unlocked, and a reed switch mounted for closure does not automatically measure the lock. The installed kit needs a validated input for each promised state. Missing or stale inputs appear as unknown.

Parked location is the last valid GNSS fix with time and accuracy. Motion, tamper or power interruption can create an event, but motion is not proof of theft. Remote alerts need powered backhaul such as cellular or a connected gateway. A local Wi-Fi link alone cannot notify an owner far away.

The controls on this slide simulate independent sensor events for teaching. They do not actuate a lock. In the product, owners choose notification preferences and inspect evidence. No physical control endpoint belongs in the approved scope.

---

## 9. The car can sleep. The kit still needs energy.

**Observe · Always connected describes the power path—not unlimited battery life.**

The hardware needs a dedicated rechargeable energy store, protected power path, safe charging, fuse, regulation and a defined low-energy mode. A switched accessory socket is insufficient. The RTC backup cell preserves time; it does not power the gateway, GNSS or modem.

The calculator is a planning illustration: nominal energy multiplied by a usable-energy allowance, divided by measured average draw. With 24 Wh, 80% usable energy and 0.30 W average load, the estimate is 64 hours. The proposal’s ideal 24 / 0.30 = 80 hours excludes derating. Neither is a measured rating or a confirmed battery selection.

The proposed parked-autonomy target is at least 72 hours under a commissioned profile. Test sleep, wake, GNSS acquisition, radio bursts, temperature, aging and conversion losses. The owner sees remaining reserve, last external power and low-energy warnings. Cellular power can dominate; a longer target may require more usable energy or less average load.

---

## 10. Read the vehicle as connected systems.

**Observe · A sensor on a housing cannot reveal everything inside the component.**

A battery electric vehicle contains a traction battery and BMS, inverter, motor, onboard charger, DC/DC conversion and auxiliary supply, thermal management, chassis and body systems. Auralis must distinguish what is physically present from what is actually instrumented.

Prefer authorized OEM signals for internal and safety-relevant measurements, such as cell voltages, pack current, charging state and diagnostic codes. External sensors can add surface temperature, body motion, location, closure, selected flow or safe low-voltage measurements.

Battery state of charge (SOC) is remaining charge relative to defined usable capacity. State of health (SOH) describes degradation against a reference such as capacity or resistance. A voltage snapshot cannot establish reliable SOH, and SOC is not a universal voltage-to-percentage conversion. Unsupported values must remain unavailable.

Sources: [R11](https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work)

---

## 11. Every measurement needs a purpose.

**Observe · A precise-looking number still needs units, time, location and calibration.**

The demonstrator candidates include DS18B20 temperature probes, an MPU6050 IMU, NEO-6M GNSS, ACS712 current modules, voltage dividers, an encoder, YF-S201 water-flow sensor and separate closure/lock inputs. They support a safe low-voltage learning rig, not an approved road installation.

Initial sampling targets in the proposal are 1 Hz temperature and GNSS, 10–50 Hz current/voltage, 100 Hz IMU with local features, and door events with heartbeats. These are profiles to test. DS18B20 conversion can take 750 ms at 12-bit resolution. An external probe is not an internal battery-cell thermometer; a cabin IMU is not a high-bandwidth motor bearing instrument.

Check the actual board, logic levels, reference accuracy and calibration. An ADS1115 is a multiplexed ADC, not a vibration acquisition system. A divider has no galvanic isolation and must respect a 3.3 V input’s range. Rich battery health, TPMS and high-voltage measurements remain OEM/instrumentation integration work.

Sources: [R15](https://free-electronic.com/product/ds18b20-waterproof-digital-thermal-probe-1m/) · [R16](https://free-electronic.com/product/mpu6050-module-gy-521/) · [R17](https://free-electronic.com/product/ublox-neo-6m-0-001-gps-module/) · [R18](https://free-electronic.com/product/ac-dc-current-sensor-module-acs712-5a/) · [R19](https://www.ram-e-shop.com/ar/shop/kit-vs-dc-ii-dc-voltage-sensor-module-sku-vs-dc2-7766) · [R21](https://free-electronic.com/product/motor-speed-encoder-sensor-module-blue/) · [R22](https://free-electronic.com/product/water-flow-sensor-yf-s201/) · [R33](https://www.allegromicro.com/~/media/Files/Datasheets/ACS712-Datasheet.ashx?la=en) · [R35](https://www.analog.com/media/en/technical-documentation/data-sheets/ds18b20.pdf) · [R36](https://www.ti.com/lit/ds/symlink/ads1115.pdf)

---

## 12. Make the first twin small enough to prove.

**Observe · Prove the information loop on a bench before qualifying a vehicle.**

The first useful subsystem is a thermal block with controlled heat, a water loop, pump, flow meter and temperature probes. A guarded motor/encoder branch can demonstrate load and motion signals separately. Two ESP32 boards represent a gateway and a nearby zone node.

The rig can show acquisition, calibration, local access, time-stamped history, explained anomalies, offline recovery and a bounded five-minute thermal prediction. Use reference instruments and controlled operating sessions. Record hardware and calibration versions so the model has a meaningful asset identity.

Development boards and hobby modules are prototype candidates, not automotive-qualified parts. Do not attach these voltage, current or CAN modules directly to a traction pack or production vehicle bus. Production requires engineered power, interfaces, harnesses, environmental design and vehicle-specific validation. Exact schematics and pin assignments belong to the next technical phase.

---

## 13. Many sensors. One coherent history.

**Observe · Adding nodes increases coverage; it does not make the gateway redundant.**

Use local I2C/SPI links for short board connections, suitable 1-Wire temperature networks and point-to-point UART for devices such as GNSS. UART itself is not a robust addressed multidrop network. RS485 needs a protocol and addressing. CAN needs a controller, transceiver, correct topology and bandwidth budget.

The classic ESP32 has a TWAI controller, while MCP2515 is a separate Classical CAN controller option for the laboratory. CAN FD requires different support. The prototype’s chosen modules are for the bench network, not a permission to connect to a vehicle bus.

The gateway validates and buffers timestamped records, offers authenticated local access, then sends batches to cloud ingestion. Cloud services keep the archive and model registry. A zone fault should be visible without stopping every other zone; gateway or supply failure can still stop centralized monitoring. An OEM-authorized TCU may replace our acquisition path while preserving the same asset contract.

Sources: [R12](https://documentation.espressif.com/esp32_datasheet_en.html) · [R13](https://www.microchip.com/en-us/product/MCP2515) · [R29](https://lampatronics.com/product/max485-ttl-to-rs485-converter-module)

---

## 14. Lose the internet. Keep the evidence.

**Observe · An offline car cannot send a new remote alert.**

An already enrolled phone can use authenticated local access while the gateway records to a sized SD buffer. Local warnings remain available if the device has power. A remote viewer sees last known state and missed check-ins, not new live observations. Cloud training and remote push need backhaul.

When connectivity returns, upload resumable batches carrying original sample time, sequence, asset identity and catalog version. Acknowledge durable receipt before removing records. Deduplicate retries so the timeline does not grow duplicate events. Show sample time separately from upload time.

The proposal targets at least 72 hours of buffer at the measured profile. At an illustrative encoded 1 kB/s, 72 hours is 259.2 MB before overhead; annual raw volume is 31.536 GB per vehicle. Full-card, corrupted write, clock failure, restart and interrupted-upload behavior must be tested. Declare any gap rather than silently inventing the missing data.

---

## 15. The most useful sensor is a memory.

**Observe · Archive is a core product feature, not a disposable live stream.**

The core policy proposes 12 months of raw telemetry and ownership-term summaries, service records and model lineage, subject to explicit consent, cost, export and deletion terms. A rolling one-day-only store cannot support the promised longitudinal learning. This policy is a proposal, not a promise of infinite storage.

Replay synchronizes the selected time across scene, signals and events. Use the catalog and rules active then; label later reanalysis separately. Gaps, uncertain timestamps and interpolation must be visible. A missing door sample cannot be converted into a confident lock state.

The slider uses a small pedagogical incident trace with an intentional gap. It teaches replay semantics; it is not a real driving record or crash reconstruction. The delivered application also includes a longer generated replay fixture. Low-cost GPS and IMU events do not establish legal accident causation.

---

## 16. First ask: can we trust this signal?

**Reason · Unknown is a valid and necessary answer.**

Validate source identity, units, timestamp, plausible range, calibration and heartbeat before evaluating a component. A stuck value, discontinuous clock, absent node or contradictory reading must carry a quality state. False precision is especially dangerous in a realistic 3D interface.

Green means no issue detected in the available valid signals. Amber means attention. Red means urgent review. Gray means unknown or unsupported. Keep labels and icons as well as color, and distinguish a selected component outline from a health state. Avoid one universal vehicle-health percentage.

The reasoning chain is measurement quality, calculated metric, persistent deviation, plausible causes, then technician-confirmed outcome. If coverage is insufficient, disable or qualify the affected diagnosis or model. A high temperature without reliable context may warrant inspection but cannot name a failed pump with certainty.

---

## 17. Now the readings become a story.

**Reason · Correlated readings justify investigation—not a confirmed cause.**

The illustrative incident combines a falling flow trace with a rising temperature trace. Real rules should consider pump command, heat load, operating mode, persistence and calibration. Low flow while a pump is intentionally off means something different from low flow under a commanded cooling load.

Useful aggregations include temperature rate-of-rise and time above a catalog limit, maximum-minus-minimum cell voltage when authorized BMS data exists, aligned P = V × I, and energy integrated over time. Convert seconds to hours when reporting Wh; do not confuse battery energy with wall charging energy.

An alert should preserve component, event time, severity, method, triggering readings, quality and next action. Use hysteresis, duration and duplicate suppression. Thresholds are versioned and require engineering validation. Do not present an arbitrary rule threshold as a universal EV standard.

---

## 18. One pattern. More than one explanation.

**Reason · The interface should show evidence and the next discriminating check.**

Low measured flow and rising temperature could be consistent with a restriction or trapped air, reduced pump delivery, or a biased flow sensor. These alternatives do not deserve invented probability percentages. The first step may be to verify actual flow with an independent reference.

The mechanic sees aligned traces, operating conditions and history, chooses an inspection path, and records evidence. Checking pump supply and commanded output can separate an electrical issue from a hydraulic one. A reference flow check can separate a sensor problem from a physical problem.

A what-if scenario can compare the temperature expected if flow were restored, within model support. It cannot prove that a particular repair will restore flow. Keep the causal diagnosis, proposed intervention and numerical scenario distinct. Manual assumptions are allowed when measurements are absent, but they must be labeled and cannot become measured training labels.

---

## 19. Test the possibility before the repair.

**Reason · A lower predicted temperature supports a hypothesis; it does not confirm a repair.**

This interactive chart executes the fitted model from the React prototype. It compares a baseline flow of 2.2 L/min with a chosen flow, holding starting temperature 42.1 °C, inlet 29 °C and ambient 28 °C equal. The heat-load control changes both comparison cases equally. Predictions cover five minutes in 10-second steps.

The model is fitted from synthetic sessions for AUR-001 and KIT-EV-01 / r2. Demonstration bounds are flow 1.5–6 L/min, nominal heat-load input 0.8–4 kW, ambient 19–34 °C, inlet 21–40 °C and initial temperature 25–60 °C. The load value is the demo recipe’s nominal kW input (synthetic, not physically calibrated), not a calibrated vehicle kW reading. Unsupported inputs are refused.

Both curves are computed, not decorative artwork. Their accuracy on generated data does not establish real thermal behavior. A production model needs independent controlled bench experiments and vehicle-specific validation. No result on this slide is sent to the car, added to telemetry or treated as a confirmed service outcome.

---

## 20. The model learns how this system responds.

**Reason · Start with a simple, testable subsystem model.**

The delivered demo uses regularized linear regression for the temperature change over a 10-second step. Its features are an offset, a nominal synthetic heat-load input, flow multiplied by the block-to-inlet temperature difference, and block-to-ambient difference. Repeated steps create a five-minute rollout.

This resembles a simplified energy-balance structure, but its fitted coefficients belong to synthetic data and a defined recipe. The formal next step is a calibrated thermal rig model, compared with persistence and a simple physical baseline. Add more complicated ML only if independent validation justifies it.

Anomaly detection asks whether behavior differs from expectation. A scenario asks what the model predicts under supported assumptions. Fault classification needs independent confirmed cases. Battery SOH or remaining useful life needs reference capacity or aging labels. These are different products of evidence; training a regression does not automatically deliver them all.

---

## 21. Give the model a future it has not seen.

**Reason · No shuffled neighboring samples. No synthetic score sold as field accuracy.**

The initial generated dataset has 60 complete sessions, each with 90 ten-second samples. The demo uses the earliest 42 sessions for fitting and the later 18 for testing. The held-out evaluation rolls each session forward for 30 steps, rather than judging only single adjacent samples.

The supplied model reports about 0.014 °C mean absolute error on the synthetic five-minute tests versus about 1.159 °C for a persistence baseline. These values describe the generator and recipe, not an installed vehicle. The main stage deliberately emphasizes the evaluation design rather than making that tiny number a sales claim.

For a new candidate, compare it with the active model on the same held-out cohort. Report error by operating regime, reject unsupported inputs, and inspect coverage and drift. For fleet-wide claims, hold out vehicles as well. Real fault detection also needs false-alert rates, detection delay, recall of tested conditions and technician confirmation.

---

## 22. Each new week is a chance to learn.

**Reason · More data earns a new candidate—not automatic trust.**

The intended service collects new observations and confirmed outcomes continuously. A daily or weekly scheduler checks that enough eligible, consented, correctly identified and quality-controlled data has arrived. It skips when data is insufficient and reports failures rather than silently advancing a version.

Eligible data creates a reproducible snapshot and a candidate, sometimes called a challenger. Training recipes are approved and tied to the vehicle and configuration. The candidate is compared with the champion and a simple baseline on later complete sessions. Failed validation leaves the current approved model unchanged.

The React prototype includes actual browser-side fitting, validation, model history and rollback on generated data. Its scheduling check runs while the application is open; it is not a 24/7 backend. The slide animation is a lifecycle walkthrough, not a training job. Production needs server jobs, retries, resource limits, artifacts, audit and monitoring.

---

## 23. Better models need a controlled release.

**Reason · Training completion is never the publication gate.**

An approved low-risk recipe may automatically promote a candidate only after identity, configuration, data, error, baseline and regression checks pass. Higher-consequence diagnostic changes need review. The model card states asset, features, period, test cohort, horizon, envelope, limitations and approval.

The prototype’s illustrative policy requires a five-minute MAE at most 2 °C, improvement over persistence and no more than 5% regression relative to the champion on the same cohort. These are demo gates, not automotive standards. Production thresholds and uncertainty calibration require domain approval.

Monitor data quality and drift after promotion. A post-repair configuration change can invalidate the old model, requiring suspension and fresh validation; do not assume every repair is immediately learnable. Keep version lineage and audited rollback. The current model remains available when a candidate fails, subject to its own continuing validity.

---

## 24. The repair outcome completes the loop.

**Reason · “No fault found” and “insufficient evidence” are useful outcomes too.**

The alert lifecycle is new, acknowledged, under inspection, then resolved or dismissed with a reason. Assign responsibility and keep the supporting event window. A technician records checks, confirmed cause, repair, parts or configuration changes and post-service observations.

A scenario is a forecast under assumptions; an inspection is evidence about the cause; a post-repair measurement is evidence about the outcome. Store these as different records. A selected repair preset must not automatically mark a fault as confirmed or close a case.

Over time, verified outcomes make diagnostics more useful and allow the team to evaluate whether the service improved maintenance decisions. They may supply labels for future models if independent cases and permissions are sufficient. Product value comes from this closed evidence loop, not from retraining for its own sake.

---

## 25. Two workspaces. Two clear questions.

**Experience · Live, replay and simulated states must never be visually ambiguous.**

Monitor and History answers which car, how current, what needs attention and why. It includes supported readings, component inspection, explained alerts, event replay and service evidence. The default owner view uses plain language; the technician can open deeper traces.

Simulation Studio uses the same vehicle and component identity with a prominent simulated state. It shows model version, source snapshot, supported inputs, equal-baseline comparison, horizon, validity and saved experiments. Training readiness and model lifecycle live here; the owner need not understand ML terminology.

The React prototype expands the two core workspaces into supporting routes: Overview, My car, Protection, History, Care, Workshop, What if, My car model, Garage, Devices, Setup, Settings, Help and Welcome. A production service still needs authentication, backend telemetry, real notifications and operational infrastructure.

---

## 26. Three views. The same vehicle.

**Experience · A view switch changes presentation—not identity, history or the model.**

The interactive 3D geometry is the original Auralis One kit from the React project, Platinum edition 3.0. Exterior helps owners recognize their car. Components reveals internal systems for investigation. Digital offers a translucent or wireframe treatment for relationships and overlays.

All modes share stable component IDs. Selection persists across views and links to the same sensor map, readings and service history. Gray or explicit unknown states mark uninstrumented parts. A realistic visual must not imply that every component has a sensor or a validated predictive model.

Drag the car to rotate, use the view buttons and reset the camera. Where WebGL is unavailable the presentation uses a software rendering of the same geometry. Textual descriptions remain available. The original kit is a demonstrator, not manufacturer CAD or a claim of exact production dimensions.

---

## 27. The owner should need no manual.

**Experience · Keep the main action clear; reveal technical detail only when useful.**

The owner journey begins with authentication, QR identification, private activation, compatible model confirmation and guided sensor checks. Invalid claims, previously owned devices, unsupported models and no connectivity need explicit recovery paths. The React demo uses a demonstration claim code, not real camera scanning or production authorization.

On mobile, prioritize car selection, current state, parked location, lock observations, power reserve, one important care item and local connection. Show when data is stale. A notification preference is not proof that the phone can receive background push; production delivery requires registration, permissions and backhaul.

An enrolled app should cache required assets and offer a lightweight local table/chart fallback. Responsive controls need large touch targets, keyboard access, readable legends, Arabic/English localization and right-to-left support in production. Include loading, empty, stale, partial, failed-sync and permission-denied states rather than designing only the ideal online screen.

---

## 28. Depth for specialists. Clarity for everyone else.

**Experience · Catalog and installation detail belongs in professional workspaces.**

Owners view their vehicles and manage consent. Technicians investigate assigned vehicles and write service outcomes. Fleet managers prioritize cases and assign access. Engineers run approved experiments. Catalog administrators publish reviewed packages; organization administrators manage membership and billing.

Manufacturer onboarding selects a supported catalog, binds the asset or VIN, checks required channels, records installation and calibration, and hands ownership over privately. The catalog includes compatible hardware, signal sources, component IDs, visual mapping, units, ranges, sample profile, alert definitions, model compatibility and rollback.

The proposal intentionally leaves detailed wiring and pin maps to technical planning. They are required installer/developer deliverables, not decisions for an ordinary owner. A production platform must enforce permissions in services, not just hide buttons. Support access is audited and limited; it is not routine unrestricted access to customer locations.

---

## 29. Build the platform as accountable blocks.

**Deliver · The catalog and event contract connect hardware, data, UI and models.**

Product and domain own the support matrix, customer decisions, alert language and acceptance. Hardware/embedded owns calibrated acquisition, node health, local access, buffering and signed deployment. Backend/data owns private provisioning, ingestion, history, rules, service cases and audit.

Frontend/mobile/3D owns two coherent workspaces, three mapped views, onboarding, accessibility and connectivity states. Data science owns collection experiments, labels, baselines, model cards, evaluation and guarded publication. Validation/operations owns regression packs, failure drills, backups, restoration, incident response and qualification evidence.

Define a shared event contract containing asset/component/sensor identity, original time, units, quality, sequence and catalog version. Detailed APIs, cloud provider, database, bandwidth budgets, production parts and deployment topology follow in technical design. Those choices can change without silently changing the approved customer promise.

---

## 30. Earn the right to connect a real car.

**Deliver · A beautiful simulation proves neither sensor accuracy nor road readiness.**

Begin with catalog validation and generated/replayed signals through the real ingestion and UI path. Emulate missing, delayed, duplicated and invalid messages. Then test the actual gateway and nodes using safe reference signals and a protected hardware-in-the-loop rig.

Exercise internet loss, interrupted uploads, restart, full or removed SD card, node disconnects and power loss. Verify original timestamps, deduplication, durable acknowledgment and visible gaps. Test copied QR claims, wrong tenants, revoked devices and unauthorized catalog changes.

Only then evaluate an approved vehicle adapter with qualified integration support, documented bus impact and allowed message behavior. Commission actual mounting, sensor identity, time and calibration. Production road release also requires electrical/interface review, environmental and EMC testing, cybersecurity and applicable approval assessment. No deliberate hazardous faults should be created on road vehicles.

---

## 31. Affordable modules. A larger engineering job.

**Deliver · EGP 2,590 is a module subtotal, not the installed system price.**

The proposal checked Free Electronic, RAM Electronics and Lampatronics listings on 11 November 2026. The selected module subtotal was EGP 2,590 excluding an unavailable ADS1115, or EGP 2,865 including its listed EGP 275 price. These are historical observations; current stock and prices must be reconfirmed.

The list includes two ESP32 boards, five temperature probes, an IMU, GNSS, two current modules, two dividers, closure switches, speed and water-flow sensing, SD/RTC modules and two CAN modules. The complete rig also needs mechanical parts, reference instruments, a safe supply, independent backup power/charger, lock-position inputs, protection, harness, enclosures, SD media, assembly and spares.

Production cost adds qualification, installation, connectivity, cloud, support and engineering. Check seller errors against manufacturers: the DS3231 is I2C; ACS712 sensitivity must match its actual suffix; a printed hose connector is not a YF-S201 sensor. No supplier module in this list is treated as automotive-qualified.

Sources: [R14](https://free-electronic.com/product/esp32-development-board-38-pin/) · [R15](https://free-electronic.com/product/ds18b20-waterproof-digital-thermal-probe-1m/) · [R16](https://free-electronic.com/product/mpu6050-module-gy-521/) · [R17](https://free-electronic.com/product/ublox-neo-6m-0-001-gps-module/) · [R18](https://free-electronic.com/product/ac-dc-current-sensor-module-acs712-5a/) · [R19](https://www.ram-e-shop.com/ar/shop/kit-vs-dc-ii-dc-voltage-sensor-module-sku-vs-dc2-7766) · [R20](https://free-electronic.com/product/reed-switch/) · [R21](https://free-electronic.com/product/motor-speed-encoder-sensor-module-blue/) · [R22](https://free-electronic.com/product/water-flow-sensor-yf-s201/) · [R23](https://www.ram-e-shop.com/ar/shop/kit-sd-card-module-micro-sd-card-module-for-arduino-or-mcu-7056) · [R24](https://lampatronics.com/product/ds3231-high-precision-real-time-clock-rtc-module-without-battery) · [R25](https://lampatronics.com/product/mcp2515-can-bus-module) · [R26](https://www.ram-e-shop.com/shop/kit-ads1115-adc-ads1115-16-bit-i2c-adc-module-7677) · [R31](https://www.analog.com/en/products/ds3231.html) · [R33](https://www.allegromicro.com/~/media/Files/Datasheets/ACS712-Datasheet.ashx?la=en) · [R34](https://lampatronics.com/product/water-flow-sensor-hose-connector-model-yf-s201-1-2-inch-1pcs)

---

## 32. Trust is part of the architecture.

**Deliver · The system must protect both the vehicle record and the limits of its claims.**

Location and driving history are sensitive. Enforce tenant and asset isolation, least privilege, explicit technician access, audit, consent, export, deletion and ownership-transfer rules. Cross-customer training requires permitted use; do not silently pool personal histories.

Device secrets are separate from QR labels. Require encrypted transport, revocation, secure boot and signed updates where the platform supports them, plus an appropriate local-storage protection design. A prepared customer kit still needs a vendor-managed security update and recovery route.

The managed pilot proposes 99.5% monthly cloud monitoring availability at a defined boundary; it is not an achieved SLA. Measure device power/network separately from cloud health. Specify recovery targets, restore backups and surface stale or partial data. No product claim includes guaranteed theft prevention, emergency response, accident causation, battery fire prediction, universal remaining life or replacement of OEM safety systems.

---

## 33. Sell a better decision. Measure whether it helps.

**Deliver · Validate customer value before committing to scale or savings claims.**

The proposed retrofit business combines hardware, installation and optional cloud subscription. Manufacturer contracts combine integration per vehicle family, per-active-vehicle service, support and an optional engineering workspace. Development Studio can be licensed per team/project with integration separately scoped. These are hypotheses, not validated prices.

The pilot compares downtime, diagnosis time, repeat visits, installation time, data availability, false alerts and confirmed outcomes against an agreed baseline. Calculate value from verified avoided downtime and maintenance effort, then subtract hardware, installation, subscription, connectivity and extra inspection costs.

Recurring costs include storage, ingestion, model jobs, network service and support. At the illustrative 1 kB/s profile, 1,000 vehicles produce 86.4 GB/day before replication. Scope bespoke CAD, decoding, cellular, specialist inspection and custom ML separately. The business owner approves pricing only after a costed paid pilot and measured support burden.

---

## 34. Scale evidence before vehicle coverage.

**Deliver · Custom silicon follows a proven need; it does not block the first product.**

The current deliverable is a runnable React demonstration with generated data, original 3D modes, history, local state, actual synthetic thermal fitting, bounded comparison and model version flows. It is not connected to sensors or a deployed cloud. The presentation itself is a teaching artifact, not that backend.

The next stage is the low-voltage demonstrator: calibrated channels, catalog, monitoring, replay, recovery and one validated thermal model. Then run one vehicle pilot with authorized signal access, a trained installer, customer maintenance feedback and controlled cloud services. Expand commercial editions only when hardware, installation, economics and support are repeatable.

More vehicle families, richer battery models and developer tools require their own gates. A Verilog/FPGA experiment may later test a demonstrated power, cost or integration need. An ASIC additionally requires verification, interfaces, physical design, manufacturing, test, tools and relevant qualification. There is no evidence yet that a custom IC is needed or economical.

---

## 35. What would make this ready to pilot?

**Deliver · These are proposed targets. Each needs a defined test and an owner.**

At the commissioned profile and agreed network condition, the proposal targets 95% of dashboard updates within two seconds locally and five seconds through cloud. It also targets no unexplained loss in a 24-hour bench soak and a buffer sized for at least 72 hours, with restart and interrupted-upload recovery.

For temperature, target at most 1 °C measurement error over the bench test range. For the five-minute thermal model, propose at most 2 °C held-out MAE and improvement over an agreed baseline. Electrical tolerances require actual calibration before publishing power estimates. Verify every injected rule scenario, unsupported-input refusal and access-control test.

The usability target is at least four of five representative users completing claim, alert inspection and replay without facilitation. Commercial readiness needs a complete installed cost, accepted paid-pilot terms, documented compatibility and responsibilities. Field false-alert limits, uncertainty quality, power autonomy and production qualification must also be explicitly agreed. Failed gates restrict the affected feature; they are not hidden by the UI.

---

## 36. Can the team explain the whole loop?

**Deliver · Observe faithfully. Preserve context. Predict within evidence. Learn from outcomes.**

Use the four scenario questions on this scene to check understanding. An offline kit can buffer and warn locally, but cannot deliver a new remote notification without backhaul. A poor candidate must not replace a still-valid champion. A lower simulated temperature is not proof of a fault or repair. A closed door is not necessarily locked.

Ask each discipline to trace one event end to end: physical component, signal quality, gateway, original timestamp, archive, alert, technician evidence, scenario, confirmed outcome and future model eligibility. If a link has no owner or contract, the implementation plan is incomplete.

The recommended next team decision is to approve one demonstrator configuration, the read-only product boundaries, the first thermal use case and measurable acceptance gates. Then create detailed schematics, catalog/pin maps, data/API contracts, collection experiments, cloud operations and an integration schedule. The aim is a trustworthy small system that can grow, not an untestable universal promise.