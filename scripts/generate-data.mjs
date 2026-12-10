import { mkdir, writeFile } from "node:fs/promises";
import {
  generateSessions,
  initialEvents,
  historyTrace,
} from "../src/lib/data.js";
import { trainModel } from "../src/lib/model.js";
await mkdir("fixtures", { recursive: true });
const sessions = generateSessions();
for (const [name, data] of Object.entries({
  "training-sessions": sessions,
  "initial-model": trainModel(sessions),
  "morning-replay": historyTrace(),
  events: initialEvents,
})) {
  await writeFile("fixtures/" + name + ".json", JSON.stringify(data, null, 2));
  console.log("fixtures/" + name + ".json");
}
