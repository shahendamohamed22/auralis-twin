import { mkdir, writeFile } from "node:fs/promises";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { buildCar, disposeModel } from "../src/lib/car-model.js";
// GLTFExporter uses the browser FileReader API for embedded buffers.
class NodeFileReader {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((v) => {
      this.result = v;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((v) => {
      this.result =
        "data:" + blob.type + ";base64," + Buffer.from(v).toString("base64");
      this.onloadend?.();
    });
  }
}
globalThis.FileReader = NodeFileReader;
await mkdir("public/models", { recursive: true });
for (const mode of ["exterior", "components", "digital"]) {
  const model = buildCar({ mode });
  model.updateMatrixWorld(true);
  const out = await new GLTFExporter().parseAsync(model, {
    binary: true,
    onlyVisible: true,
  });
  await writeFile(
    "public/models/auralis-one-" + mode + ".glb",
    Buffer.from(out),
  );
  console.log(mode + ": " + out.byteLength + " bytes");
  disposeModel(model);
}
