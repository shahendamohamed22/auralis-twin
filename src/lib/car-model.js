import * as THREE from "three";
// Original Auralis One geometry. Meters, Y up, +X front. One topology, three presentations.
const C = {
  unknown: "#a6aba7",
  body: "#b8c9b9",
  dark: "#203732",
  glass: "#233d3b",
  battery: "#6ba99c",
  motor: "#829ea1",
  cooling: "#d7a35a",
  inverter: "#92a5b5",
  doors: "#a4bcaa",
  gps: "#adc973",
  imu: "#a4a1c1",
  gateway: "#9a9fc1",
  backup: "#c39e6a",
  wheels: "#293831",
};
function material(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.37,
    metalness: 0.3,
    ...opts,
  });
}
function roundedBox(w, h, d, r = 0.08) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 10,
  });
  g.translate(0, 0, -d / 2);
  return g;
}
export function buildCar({
  mode = "exterior",
  selected = null,
  unlocked = false,
  coolingIssue = true,
} = {}) {
  const root = new THREE.Group();
  root.name = "Auralis One · KIT-EV-01 r2";
  root.userData = { assetId: "AUR-001", original: true, units: "meters", mode };
  const solids = [],
    wire = mode === "digital",
    inside = mode === "components";
  function add(geometry, color, pos, id, opts = {}) {
    const mat = material(color, opts);
    const m = new THREE.Mesh(geometry, mat);
    m.position.set(...pos);
    m.castShadow = !wire;
    m.receiveShadow = true;
    m.userData = { componentId: id, baseColor: color };
    m.name = id || "body";
    root.add(m);
    solids.push(m);
    if (selected === id) {
      mat.emissive.set("#478f70");
      mat.emissiveIntensity = 0.32;
    }
    return m;
  }
  const box = (size, pos, id, color = C[id], opts = {}) =>
    add(roundedBox(...size), color, pos, id, opts);
  // Lower body profile with actual wheel arch cutouts.
  const s = new THREE.Shape();
  s.moveTo(-2.3, 0.55);
  s.lineTo(-1.99, 0.55);
  s.quadraticCurveTo(-1.96, 1.04, -1.47, 1.06);
  s.quadraticCurveTo(-0.99, 1.04, -0.95, 0.55);
  s.lineTo(0.95, 0.55);
  s.quadraticCurveTo(0.99, 1.04, 1.47, 1.06);
  s.quadraticCurveTo(1.97, 1.04, 1.99, 0.55);
  s.lineTo(2.32, 0.58);
  s.quadraticCurveTo(2.48, 0.62, 2.46, 0.83);
  s.quadraticCurveTo(2.43, 1.02, 2.16, 1.08);
  s.lineTo(1.02, 1.16);
  s.lineTo(-1.32, 1.17);
  s.lineTo(-2.17, 1.1);
  s.quadraticCurveTo(-2.45, 1.02, -2.4, 0.78);
  s.quadraticCurveTo(-2.38, 0.6, -2.3, 0.55);
  const shellGeo = new THREE.ExtrudeGeometry(s, {
    depth: 1.86,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    curveSegments: 22,
  });
  shellGeo.translate(0, 0, -0.93);
  const shell = add(shellGeo, C.body, [0, 0, 0], "body", {
    metalness: 0.55,
    roughness: 0.26,
    transparent: inside,
    opacity: inside ? 0.08 : 1,
    depthWrite: !inside,
  });
  shell.visible = !wire;
  // Glass cabin follows a compact shooting-brake profile.
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.54, 1.15);
  cabinShape.quadraticCurveTo(-1.31, 1.48, -1.03, 1.68);
  cabinShape.quadraticCurveTo(-0.75, 1.78, 0.35, 1.74);
  cabinShape.quadraticCurveTo(0.77, 1.67, 1.27, 1.17);
  cabinShape.lineTo(-1.54, 1.15);
  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.57,
    bevelEnabled: true,
    bevelSize: 0.045,
    bevelThickness: 0.05,
    bevelSegments: 3,
    curveSegments: 22,
  });
  cabinGeo.translate(0, 0, -0.785);
  const cabin = add(cabinGeo, C.glass, [0, 0, 0], "body", {
    metalness: 0.5,
    roughness: 0.17,
  });
  cabin.visible = !inside && !wire;
  const roof = box([1.45, 0.065, 1.52], [-0.36, 1.75, 0], "body", C.body);
  roof.visible = !inside && !wire;
  const chassis = box([3.7, 0.11, 1.63], [0, 0.42, 0], "body", "#293b35");
  chassis.visible = !wire;
  for (const side of [-1, 1]) {
    const z = side * 0.96;
    // Window pillars, sill and read-only door panels.
    const pillar = box(
      [0.065, 0.53, 0.045],
      [-0.21, 1.41, side * 0.83],
      "body",
      C.dark,
    );
    pillar.visible = !inside && !wire;
    pillar.rotation.z = 0.06;
    const sill = box([3.1, 0.07, 0.08], [0, 0.58, z], "body", C.dark);
    sill.visible = !inside && !wire;
    for (const x of [-0.75, 0.55]) {
      const panel = box(
        [1.12, 0.43, 0.016],
        [x, 0.89, z],
        "doors",
        unlocked ? "#daae65" : C.body,
        { transparent: true, opacity: inside ? 0.1 : wire ? 0.08 : 0.7 },
      );
      panel.visible = !wire;
      const handle = box(
        [0.16, 0.035, 0.035],
        [x - 0.18, 1.06, side * 1.0],
        "doors",
        C.dark,
      );
      handle.visible = !inside && !wire;
      const latch = box(
        [0.065, 0.12, 0.06],
        [x - 0.45, 1.05, side * 0.87],
        "doors",
        unlocked ? "#db9b4b" : "#c9da8c",
      );
      latch.visible = inside || wire;
    }
    const mirror = box(
      [0.27, 0.11, 0.14],
      [1.02, 1.24, side * 1.05],
      "body",
      C.body,
    );
    mirror.visible = !inside && !wire;
  }
  // Four wheels with open alloy spokes.
  for (const x of [-1.47, 1.47])
    for (const z of [-1.0, 1.0]) {
      const tire = add(
        new THREE.CylinderGeometry(0.455, 0.455, 0.255, 48),
        C.wheels,
        [x, 0.46, z],
        "wheels",
        { roughness: 0.85, metalness: 0 },
      );
      tire.rotation.x = Math.PI / 2;
      const rim = add(
        new THREE.CylinderGeometry(0.34, 0.34, 0.27, 48),
        "#d2d8d4",
        [x, 0.46, z],
        "wheels",
        { metalness: 0.83, roughness: 0.25 },
      );
      rim.rotation.x = Math.PI / 2;
      const dark = add(
        new THREE.CylinderGeometry(0.283, 0.283, 0.276, 48),
        "#34463e",
        [x, 0.46, z],
        "wheels",
      );
      dark.rotation.x = Math.PI / 2;
      for (let j = 0; j < 5; j++) {
        const a = (j * Math.PI * 2) / 5;
        const spoke = box(
          [0.065, 0.49, 0.02],
          [x, 0.46, z + Math.sign(z) * 0.146],
          "wheels",
          "#b9c6c0",
        );
        spoke.rotation.z = a;
      }
      const hub = add(
        new THREE.CylinderGeometry(0.1, 0.1, 0.3, 24),
        "#6e857b",
        [x, 0.46, z],
        "wheels",
      );
      hub.rotation.x = Math.PI / 2;
    }
  const front = box([0.025, 0.052, 1.58], [2.47, 0.9, 0], "body", "#efffe1", {
    emissive: "#e5ffc4",
    emissiveIntensity: 0.7,
  });
  front.visible = !inside && !wire;
  const rear = box([0.025, 0.04, 1.55], [-2.46, 0.94, 0], "body", "#bc6959", {
    emissive: "#ed4c33",
    emissiveIntensity: 0.3,
  });
  rear.visible = !inside && !wire;
  const plate = box([0.03, 0.16, 0.52], [2.48, 0.69, 0], "body", "#233a32");
  plate.visible = !inside && !wire;
  const sensorParts = [];
  function part(size, pos, id, color = C[id]) {
    const m = box(size, pos, id, color, { metalness: 0.3, roughness: 0.4 });
    sensorParts.push(m);
    return m;
  }
  part([2.22, 0.23, 1.38], [0, 0.64, 0], "battery");
  for (let i = 0; i < 9; i++)
    part(
      [0.18, 0.035, 1.24],
      [-0.92 + i * 0.23, 0.79, 0],
      "battery",
      "#b6d3c6",
    );
  const motor = add(
    new THREE.CylinderGeometry(0.24, 0.24, 0.83, 32),
    C.motor,
    [-1.43, 0.8, 0],
    "motor",
  );
  motor.rotation.x = Math.PI / 2;
  sensorParts.push(motor);
  part([0.65, 0.24, 0.72], [1.48, 0.85, 0.3], "inverter");
  for (let i = 0; i < 7; i++)
    part(
      [0.55, 0.04, 0.035],
      [1.48, 1.0, 0.03 + i * 0.09],
      "inverter",
      "#d3dfdf",
    );
  part(
    [0.18, 0.46, 1.32],
    [2.03, 0.84, 0],
    "cooling",
    coolingIssue === null ? C.unknown : coolingIssue ? C.cooling : "#6ba99c",
  );
  part([0.38, 0.2, 0.3], [-1.65, 1.05, 0.52], "gateway");
  part([0.45, 0.27, 0.39], [-1.65, 0.85, -0.56], "backup");
  part([0.16, 0.06, 0.16], [0.95, 1.18, 0.38], "gps");
  part([0.14, 0.06, 0.13], [0, 0.85, 0.1], "imu");
  // Cooling hoses and orange power links are part of the same kit.
  for (const side of [-1, 1]) {
    const points = [
      new THREE.Vector3(2, 0.82, side * 0.55),
      new THREE.Vector3(1.25, 0.8, side * 0.73),
      new THREE.Vector3(0.1, 0.8, side * 0.76),
      new THREE.Vector3(-0.85, 0.8, side * 0.5),
    ];
    const m = add(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(points),
        36,
        0.025,
        8,
        false,
      ),
      coolingIssue === null ? C.unknown : coolingIssue ? "#c68f4d" : "#6da497",
      [0, 0, 0],
      "cooling",
    );
    sensorParts.push(m);
  }
  const power = add(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.65, 1, -0.56),
        new THREE.Vector3(-1.9, 1.05, 0),
        new THREE.Vector3(-1.65, 1.1, 0.52),
      ]),
      22,
      0.015,
      6,
      false,
    ),
    "#e6a367",
    [0, 0, 0],
    "backup",
  );
  sensorParts.push(power);
  // Temperature probes at battery, motor, coolant inlet/outlet and ambient.
  for (const [pos, id] of [
    [[0.6, 0.84, 0.5], "battery"],
    [[-1.43, 1.07, 0.16], "motor"],
    [[1.82, 1.1, 0.6], "cooling"],
    [[1.82, 1.1, -0.6], "cooling"],
    [[-2.1, 1.13, 0], "gateway"],
  ]) {
    const probe = add(
      new THREE.SphereGeometry(0.055, 14, 10),
      "#e6e6b9",
      pos,
      id,
    );
    sensorParts.push(probe);
  }
  for (const m of sensorParts) m.visible = inside || wire;
  if (wire) {
    for (const [geo, pos] of [
      [shellGeo, [0, 0, 0]],
      [cabinGeo, [0, 0, 0]],
    ]) {
      const lines = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, 12),
        new THREE.LineBasicMaterial({
          color: "#4f8d80",
          transparent: true,
          opacity: 0.4,
        }),
      );
      lines.position.set(...pos);
      lines.name = "Digital body outline";
      root.add(lines);
    }
    for (const m of sensorParts) {
      m.material.transparent = true;
      m.material.opacity = 0.83;
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(m.geometry, 25),
        new THREE.LineBasicMaterial({
          color: "#ecfff4",
          transparent: true,
          opacity: 0.55,
        }),
      );
      m.add(edge);
    }
  }
  if (inside) {
    // Lift component identities slightly, retaining their real placement.
    for (const m of sensorParts) m.position.y += 0.13;
  }
  return root;
}
export function disposeModel(model) {
  const geometries = new Set(),
    materials = new Set();
  model.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material)
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
        materials.add(m),
      );
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}
