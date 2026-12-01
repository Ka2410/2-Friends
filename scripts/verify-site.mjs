import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignored = new Set([".git", "node_modules", ".next", "dist", "build"]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".") && entry.name !== ".github") continue;
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await walk(absolute));
    else if (entry.isFile()) result.push(absolute);
  }
  return result;
}

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

const files = await walk(root);
const relative = file => path.relative(root, file).split(path.sep).join("/");
const htmlFiles = files.filter(file => file.endsWith(".html"));
const cssFiles = files.filter(file => file.endsWith(".css"));
const jsFiles = files.filter(file => file.endsWith(".js"));

if (htmlFiles.length === 0) throw new Error("No HTML entry points were found.");

let checkedReferences = 0;
const failures = [];

async function checkReference(ownerFile, rawValue) {
  let value = rawValue.trim();
  if (!value || value.includes("${")) return; // Runtime template literals are not static paths.
  try { value = decodeURIComponent(value); } catch {}
  if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) return;
  const clean = value.split(/[?#]/, 1)[0];
  if (!clean) return;
  const target = path.resolve(path.dirname(ownerFile), clean);
  if (!target.startsWith(root + path.sep) && target !== root) return;
  let resolved = target;
  if (value.endsWith("/")) resolved = path.join(target, "index.html");
  checkedReferences++;
  if (!(await exists(resolved))) failures.push(`${relative(ownerFile)} -> ${value}`);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    await checkReference(file, match[1]);
  }
}
for (const file of cssFiles) {
  const css = await readFile(file, "utf8");
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    await checkReference(file, match[1]);
  }
}

if (failures.length) {
  throw new Error(`Missing local references:\n- ${failures.join("\n- ")}`);
}

for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(`JavaScript syntax error in ${relative(file)}:\n${result.stderr || result.stdout}`);
  }
}

console.log(`Static checks passed: ${htmlFiles.length} HTML files, ${cssFiles.length} CSS files, ${jsFiles.length} JavaScript files, ${checkedReferences} local references.`);
