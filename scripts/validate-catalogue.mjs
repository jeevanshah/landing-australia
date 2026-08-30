import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ts from 'typescript';

const sourcePath = resolve('src/data/catalogue.ts');
const source = readFileSync(sourcePath, 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  fileName: sourcePath,
});
const catalogueModule = { exports: {} };
new Function('module', 'exports', compiled.outputText)(catalogueModule, catalogueModule.exports);

const {
  CATALOGUE_APPS,
  LOCATIONS,
  appMatchesLocation,
} = catalogueModule.exports;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const appIds = CATALOGUE_APPS.map((app) => app.id);
assert(new Set(appIds).size === appIds.length, 'App IDs must be unique.');

const requiredIds = [
  'google-maps', 'seek', 'linkedin', 'realestate', 'domain', 'flatmates', 'mygov', 'woolworths', 'coles',
  'opal-travel', 'service-nsw', 'ptv', 'service-victoria', 'translink', 'transperth', 'servicewa', 'adelaide-metro',
];
requiredIds.forEach((id) => assert(appIds.includes(id), `Missing required seed app: ${id}`));

for (const app of CATALOGUE_APPS) {
  assert(Object.keys(app.platforms).length > 0, `${app.id} needs at least one platform link.`);
  for (const url of Object.values(app.platforms)) {
    assert(new URL(url).protocol === 'https:', `${app.id} has a non-HTTPS platform link.`);
  }
  if (app.scope === 'state') assert(app.states?.length, `${app.id} is state-scoped without a state.`);
  if (app.scope === 'city') assert(app.cities?.length, `${app.id} is city-scoped without a city.`);
  if (app.icon) assert(existsSync(resolve('public', app.icon.replace(/^\//, ''))), `${app.id} has a broken local icon path.`);
}

const nationalIds = CATALOGUE_APPS.filter((app) => app.scope === 'national').map((app) => app.id);
for (const location of LOCATIONS) {
  const visible = CATALOGUE_APPS.filter((app) => appMatchesLocation(app, location));
  const visibleIds = new Set(visible.map((app) => app.id));
  nationalIds.forEach((id) => assert(visibleIds.has(id), `${id} is missing from ${location.city}.`));
  location.starterAppIds.forEach((id) => assert(visibleIds.has(id), `${location.city} starter app ${id} is not relevant there.`));
  const leakedStates = visible.filter((app) => app.scope === 'state' && !app.states.includes(location.state));
  assert(!leakedStates.length, `${location.city} contains wrong-state apps: ${leakedStates.map((app) => app.id).join(', ')}`);
  assert(location.starterAppIds.length >= 5 && location.starterAppIds.length <= 7, `${location.city} starter pack should contain 5–7 apps.`);
}

console.log(`Validated ${CATALOGUE_APPS.length} apps across ${LOCATIONS.length} locations.`);
