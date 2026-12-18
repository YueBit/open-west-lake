import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const spotsDir = path.join(root, "data", "spots");
const routesFile = path.join(root, "data", "routes.yaml");
const outDir = path.join(root, "src", "generated");
const outFile = path.join(outDir, "data.json");

function readYaml(file) {
  return yaml.load(fs.readFileSync(file, "utf8"));
}

function requireText(record, keys, context) {
  for (const key of keys) {
    if (typeof record?.[key] !== "string" || !record[key].trim()) {
      throw new Error(`${context}.${key} must be a non-empty string`);
    }
  }
}

const spots = fs
  .readdirSync(spotsDir)
  .filter((f) => /\.ya?ml$/.test(f))
  .sort()
  .map((file) => {
    const spot = readYaml(path.join(spotsDir, file));
    requireText(spot, ["id", "name", "summary", "story", "type", "region"], file);
    if (!Number.isFinite(spot.x) || spot.x < 0 || spot.x > 1200 ||
        !Number.isFinite(spot.y) || spot.y < 0 || spot.y > 900) {
      throw new Error(`${file}: coordinates must be within the 1200×900 map`);
    }
    if (spot.image !== undefined) {
      if (typeof spot.image !== "object" || spot.image === null) {
        throw new Error(`${file}: image must be a mapping`);
      }
      for (const key of ["src", "artist", "license", "licenseUrl", "sourceUrl"]) {
        if (typeof spot.image[key] !== "string" || !spot.image[key].trim()) {
          throw new Error(`${file}: image.${key} must be a non-empty string`);
        }
      }
      const imagePath = path.join(root, "public", spot.image.src.replace(/^\.\//, ""));
      if (!fs.existsSync(imagePath)) {
        throw new Error(`${file}: image not found: ${spot.image.src}`);
      }
    }
    if (spot.en !== undefined) {
      requireText(spot.en, ["name", "summary", "story"], `${file}.en`);
    }
    return { ...spot, _file: file };
  });

const ids = new Set();
for (const s of spots) {
  if (ids.has(s.id)) throw new Error(`duplicate spot id: ${s.id}`);
  ids.add(s.id);
}

const routesDoc = fs.existsSync(routesFile) ? readYaml(routesFile) : { routes: [] };
if (!Array.isArray(routesDoc?.routes)) throw new Error("routes.yaml: expected a routes list");
const routeIds = new Set();
for (const r of routesDoc.routes) {
  requireText(r, ["id", "name", "description"], "route");
  if (routeIds.has(r.id)) throw new Error(`duplicate route id: ${r.id}`);
  routeIds.add(r.id);
  if (!Array.isArray(r.spots) || !r.spots.length) {
    throw new Error(`route "${r.id}": expected a non-empty list of spots`);
  }
  for (const id of r.spots) {
    if (!ids.has(id)) throw new Error(`route "${r.id}" references unknown spot "${id}"`);
  }
  if (r.en !== undefined) {
    requireText(r.en, ["name", "description"], `route "${r.id}".en`);
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  outFile,
  JSON.stringify({ spots, routes: routesDoc.routes ?? [] }, null, 2) + "\n",
);
console.log(`[build-data] ${spots.length} spots, ${(routesDoc.routes ?? []).length} routes -> src/generated/data.json`);
