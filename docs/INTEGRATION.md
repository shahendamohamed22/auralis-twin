# Production integration contract

The React project is a working local demonstration. Replace the adapters below without changing the owner’s mental model. No server endpoints are currently called.

| Demo area | Production responsibility | Contract to preserve |
|---|---|---|
| `data.js` and demo scenario menu | Authenticated telemetry ingestion, signal validation, buffering and durable storage | Asset, component, timestamp, sequence, unit, quality, source and configuration travel with every observation. |
| Local state | Authorized API and durable database | Isolate organizations and vehicles; preserve immutable history across device reassignment. |
| Guided activation | Account identity, private ownership proof, device claim and revocation | QR identifies the claim; it is not a secret or permission to see location. |
| Role selector | Backend authorization | Owner, mechanic, catalog administrator and model reviewer are enforced server-side. |
| Protection | Qualified lock-position source, closure sensor, GNSS, IMU, independent power and cellular path | Report each state separately. No lock/immobilizer commands. Show last-fix time and quality. |
| Device synchronization | Local authenticated transport, SD queue and acknowledged batch ingestion | Original timestamps, resumable upload, sequence deduplication and declared data loss. |
| Model fitting | Per-vehicle feature pipeline, training workers, artifact store and model registry | Separate sources; use later complete sessions; test old and new models on the same holdout. |
| Browser schedule | Durable daily/weekly scheduler and retry policy | Skip insufficient data, retain champion on failure, review high-consequence changes, audit promotion and rollback. |
| Scenario calculation | Approved prediction service or signed on-device artifact | Bind asset/configuration/model/version; enforce validated ranges; distinguish assumptions from measurements. |
| Care journal | Service case and repair-outcome workflow | Suspected cause, actual finding, performed repair and post-repair confirmation remain distinct. |
| Notifications | Push delivery, consent, quiet hours, idempotency and delivery records | Offline cars cannot send new remote observations. Missed check-in alerts are different. |
| Illustrative map | Licensed mapping/navigation provider | Use authorized exact coordinates with timestamp, accuracy and location permission. |
| 3D geometry | Approved original or licensed model/catalog | Keep stable component IDs and avoid implying unmeasured health. |

## Example observation envelope

```json
{
  "assetId": "AUR-001",
  "deviceId": "gateway-demo-01",
  "configuration": "KIT-EV-01 / r2",
  "componentId": "cooling",
  "signal": "flow",
  "sampleTime": "2026-11-11T08:38:00Z",
  "receivedTime": "2026-11-11T08:38:01Z",
  "sequence": 10492,
  "value": 2.2,
  "unit": "L/min",
  "quality": "valid",
  "source": "synthetic"
}
```

This is a proposed envelope, not a frozen API. Mechanical pin maps, electrical isolation, safety review, CAN loading, power design, deployment vendor, persistence engine, actual routes and authentication belong to technical planning.

## Independent power

Use a dedicated protected energy store with safe charging, fuse, regulated output, current measurement, low-energy behavior and a defined independent power path. A switched accessory socket fails the parked requirement. An RTC backup cell preserves time only. Size for measured GNSS acquisition, sleep/wake behavior, radio bursts, transmission frequency, ambient temperature and aging. The UI’s 24 Wh / 0.30 W example is illustrative, not a qualified part selection or validated endurance test.

## Retention and MLOps

Archive is the core offering. Proposed baseline: 12 months of configured raw observations, ownership-term summaries/service/model lineage, and a 72-hour device buffer at the commissioned profile. Price and consent must match actual storage. No hidden indefinitely retained training copies after deletion. A model is identified by exact vehicle and configuration, optionally initialized by a physics/fleet prior, then calibrated and checked against that vehicle’s evidence.

A newer version is not automatically better. Auto-promotion must be policy-controlled, observed for drift and reversible. A repaired or replaced component may change the model’s valid configuration. Neither fitted correlation nor a successful what-if simulation establishes the causal fault.
