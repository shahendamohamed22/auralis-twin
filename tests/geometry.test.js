import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { buildCar, disposeModel } from "../src/lib/car-model.js";
const ids = [
  "battery",
  "motor",
  "cooling",
  "inverter",
  "doors",
  "gps",
  "imu",
  "gateway",
  "backup",
  "wheels",
];
for (const mode of ["exterior", "components", "digital"])
  test(
    mode + " geometry preserves the kit identities and finite bounds",
    () => {
      const car = buildCar({ mode });
      car.updateMatrixWorld(true);
      const seen = new Set();
      car.traverse((o) => {
        if (o.userData.componentId) seen.add(o.userData.componentId);
        if (o.geometry) {
          const a = o.geometry.getAttribute("position").array;
          assert.ok(Array.from(a).every(Number.isFinite));
        }
      });
      for (const id of ids) assert.ok(seen.has(id), id + " missing");
      const size = new Box3().setFromObject(car).getSize(new Vector3());
      assert.ok(size.x > 4 && size.x < 6);
      assert.ok(size.y > 1 && size.y < 3);
      assert.ok(size.z > 1 && size.z < 3);
      disposeModel(car);
    },
  );
