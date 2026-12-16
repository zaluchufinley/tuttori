import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const read = (dir) => JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));
const apps = {
  "apps/web": "@tuttori/web",
  "apps/api": "@tuttori/api",
  "apps/extension": "@tuttori/extension",
};
const members = { ...apps, "packages/shared": "@tuttori/shared" };
const depsOf = (pkg) =>
  Object.keys({ ...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies });
const appNames = Object.values(apps);

test("root declares exactly the four workspace members", () => {
  const ws = read(".").workspaces;
  assert.deepEqual([...ws].sort(), Object.keys(members).sort());
});

for (const [dir, name] of Object.entries(members)) {
  test(`${dir} exists as ${name} and is private`, () => {
    const pkg = read(dir);
    assert.equal(pkg.name, name, `${dir} must be named ${name}`);
    assert.equal(pkg.private, true, `${name} must be private`);
  });
}

test("packages/shared depends on no application", () => {
  const bad = depsOf(read("packages/shared")).filter((d) => appNames.includes(d));
  assert.deepEqual(bad, [], `@tuttori/shared must not depend on: ${bad}`);
});

for (const [dir, name] of Object.entries(apps)) {
  test(`${name} depends on no other application`, () => {
    const bad = depsOf(read(dir)).filter((d) => appNames.includes(d));
    assert.deepEqual(bad, [], `${name} must not depend on: ${bad}`);
  });

  test(`${name} resolves @tuttori/shared through the workspace`, () => {
    const resolve = createRequire(join(root, dir, "package.json")).resolve;
    assert.doesNotThrow(
      () => resolve("@tuttori/shared"),
      "build @tuttori/shared first (npm run build -w @tuttori/shared)",
    );
  });
}
