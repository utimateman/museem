#!/usr/bin/env node
// Checks every world and contribution in worlds/. No dependencies (Node 18+).
//
//   node scripts/validate.mjs            all worlds
//   node scripts/validate.mjs piano      one world
//
// What it checks (a practical subset of schemas/contribution.schema.json, plus repository rules):
//   • world.json and each contribution.json parse and have the required fields
//   • the world id in a contribution matches its folder; mode matches its folder (contextual-learning / lessons)
//   • object_id values exist in the world's objects/ catalog
//   • every media path is relative, stays inside its contribution folder, exists, and its "bytes" is the real size
//   • images have alt text; each lesson step has exactly one primary demonstration
//   • the companion Markdown (knowledge.md / instructions.md) exists and its relative links resolve
//   • nothing that looks like an API key, token or password is committed
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const worldsDir = path.join(root, 'worlds');
const only = process.argv[2];
const errors = [];
const warnings = [];
let checked = 0;

const rel = (p) => path.relative(root, p);
const fail = (file, message) => errors.push(`${rel(file)}: ${message}`);
const warn = (file, message) => warnings.push(`${rel(file)}: ${message}`);
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SECRET = /(AIza[0-9A-Za-z_-]{30,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|"(api[_-]?key|password|secret|token)"\s*:\s*"[^"]+")/i;

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    fail(file, `not valid JSON (${error.message})`);
    return null;
  }
}

function requireFields(file, obj, fields, where) {
  for (const field of fields) {
    const value = obj?.[field];
    if (value === undefined || value === null || value === '') fail(file, `${where}: missing "${field}"`);
  }
}

function checkMedia(file, dir, media, where) {
  if (!Array.isArray(media)) { fail(file, `${where}: must be a list`); return; }
  media.forEach((m, i) => {
    const at = `${where}[${i}]`;
    requireFields(file, m, ['path', 'name', 'type', 'bytes'], at);
    if (typeof m?.path !== 'string') return;
    if (/^[a-z][a-z0-9+.-]*:/i.test(m.path) || path.isAbsolute(m.path)) { fail(file, `${at}: path must be relative, not "${m.path}"`); return; }
    const full = path.resolve(dir, m.path);
    if (!full.startsWith(dir + path.sep)) { fail(file, `${at}: path leaves the contribution folder ("${m.path}")`); return; }
    if (!fs.existsSync(full)) { fail(file, `${at}: file not found: ${m.path}`); return; }
    const size = fs.statSync(full).size;
    if (m.bytes !== size) fail(file, `${at}: "bytes" is ${m.bytes} but ${m.path} is ${size} bytes`);
    if (!/^(image|video|audio)\//.test(m.type || '')) fail(file, `${at}: type must be image/*, video/* or audio/*`);
    if (/^image\//.test(m.type || '') && !m.alt) fail(file, `${at}: images need "alt" text`);
    if (/^video\//.test(m.type || '') && !m.captions) warn(file, `${at}: consider captions or a transcript for this video`);
    if (m.captions && !fs.existsSync(path.resolve(dir, m.captions))) fail(file, `${at}: captions file not found: ${m.captions}`);
    if (size > 25 * 1024 * 1024) warn(file, `${at}: ${Math.round(size / 1048576)} MB — use Git LFS or object storage for large media`);
  });
}

function checkMarkdown(mdFile, dir) {
  if (!fs.existsSync(mdFile)) { fail(mdFile, 'missing companion Markdown file'); return; }
  const text = fs.readFileSync(mdFile, 'utf8');
  if (!/^# /m.test(text)) fail(mdFile, 'should start with a "# Title" heading');
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    if (!fs.existsSync(path.resolve(dir, decodeURI(target)))) fail(mdFile, `broken link: ${target}`);
  }
}

function checkContribution(file, world, catalog, expectedMode) {
  checked++;
  const dir = path.dirname(file);
  const c = readJson(file);
  if (!c) return;
  requireFields(file, c, ['schema_version', 'world', 'mode', 'contributor', 'created_at'], 'top level');
  if (c.schema_version !== 1) fail(file, `schema_version must be 1 (got ${c.schema_version})`);
  if (c.rights_confirmed !== true) fail(file, 'rights_confirmed must be true: only submit assets you own or may share');
  if (c.world?.id !== world.id) fail(file, `world.id "${c.world?.id}" does not match folder "${world.id}"`);
  if (c.mode !== expectedMode) fail(file, `mode "${c.mode}" does not belong in this folder (expected "${expectedMode}")`);
  if (Number.isNaN(Date.parse(c.created_at))) fail(file, 'created_at must be an ISO 8601 date-time');
  if (c.review && !['draft', 'needs-expert-review', 'approved'].includes(c.review.status)) fail(file, 'review.status must be draft, needs-expert-review or approved');

  if (c.mode === 'context') {
    if (!Array.isArray(c.objects) || !c.objects.length) fail(file, 'context contributions need at least one entry in "objects"');
    (c.objects || []).forEach((o, i) => {
      const at = `objects[${i}]`;
      requireFields(file, o, ['kind', 'object', 'topic', 'domain', 'knowledge', 'anchor'], at);
      if (o.kind && !['existing', 'new'].includes(o.kind)) fail(file, `${at}: kind must be "existing" or "new"`);
      if (o.object_id && !catalog.has(o.object_id)) fail(file, `${at}: object_id "${o.object_id}" is not in worlds/${world.id}/objects/`);
      if (o.kind === 'existing' && !o.object_id) warn(file, `${at}: add "object_id" so the runtime can match the shared catalog`);
      checkMedia(file, dir, o.reference ?? [], `${at}.reference`);
      checkMedia(file, dir, o.media ?? [], `${at}.media`);
    });
    checkMarkdown(path.join(dir, 'knowledge.md'), dir);
  } else if (c.mode === 'lesson') {
    const l = c.lesson;
    requireFields(file, l, ['title', 'objective', 'difficulty', 'duration'], 'lesson');
    if (l && !['Beginner', 'Intermediate', 'Advanced'].includes(l.difficulty)) fail(file, 'lesson.difficulty must be Beginner, Intermediate or Advanced');
    if (l && !(Number.isInteger(l.duration) && l.duration > 0)) fail(file, 'lesson.duration must be a whole number of minutes');
    if (!Array.isArray(l?.steps) || !l.steps.length) fail(file, 'lesson.steps needs at least one step');
    (l?.steps || []).forEach((s, i) => {
      const at = `lesson.steps[${i}]`;
      requireFields(file, s, ['title', 'instruction', 'success'], at);
      if (!Array.isArray(s.primary) || s.primary.length !== 1) fail(file, `${at}: choose exactly one primary demonstration`);
      checkMedia(file, dir, s.primary ?? [], `${at}.primary`);
      checkMedia(file, dir, s.side ?? [], `${at}.side`);
      checkMedia(file, dir, s.pov ?? [], `${at}.pov`);
    });
    checkMarkdown(path.join(dir, 'instructions.md'), dir);
  }
}

function scanSecrets(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (!['node_modules', '.git'].includes(entry.name)) scanSecrets(full); continue; }
    if (!/\.(json|md|txt|ya?ml|js|mjs)$/i.test(entry.name)) continue;
    if (SECRET.test(fs.readFileSync(full, 'utf8'))) fail(full, 'looks like it contains a key, token or password — remove it');
  }
}

if (!fs.existsSync(worldsDir)) { console.error('No worlds/ folder found.'); process.exit(1); }
for (const id of fs.readdirSync(worldsDir).sort()) {
  const worldDir = path.join(worldsDir, id);
  if (!fs.statSync(worldDir).isDirectory() || (only && id !== only)) continue;
  const worldFile = path.join(worldDir, 'world.json');
  if (!ID.test(id)) fail(worldDir, 'world folder names must be lowercase-with-dashes');
  if (!fs.existsSync(worldFile)) { fail(worldDir, 'missing world.json'); continue; }
  const world = readJson(worldFile);
  if (!world) continue;
  requireFields(worldFile, world, ['id', 'name', 'status', 'summary'], 'world');
  if (world.id !== id) fail(worldFile, `id "${world.id}" does not match folder "${id}"`);

  const catalog = new Set();
  const objectsDir = path.join(worldDir, 'objects');
  if (fs.existsSync(objectsDir)) {
    for (const name of fs.readdirSync(objectsDir).filter((n) => n.endsWith('.json'))) {
      const objFile = path.join(objectsDir, name);
      const obj = readJson(objFile);
      if (!obj) continue;
      requireFields(objFile, obj, ['id', 'name', 'description'], 'object');
      if (obj.id !== name.replace(/\.json$/, '')) fail(objFile, `id "${obj.id}" must match the file name`);
      if (catalog.has(obj.id)) fail(objFile, `duplicate object id "${obj.id}"`);
      catalog.add(obj.id);
    }
  }

  for (const [folder, mode] of [['contextual-learning', 'context'], ['lessons', 'lesson']]) {
    const base = path.join(worldDir, folder);
    if (!fs.existsSync(base)) continue;
    for (const slug of fs.readdirSync(base).sort()) {
      const pkg = path.join(base, slug);
      if (!fs.statSync(pkg).isDirectory()) continue;
      if (!ID.test(slug)) fail(pkg, 'experience folder names must be lowercase-with-dashes');
      const file = path.join(pkg, 'contribution.json');
      if (!fs.existsSync(file)) { fail(pkg, 'missing contribution.json'); continue; }
      checkContribution(file, world, catalog, mode);
    }
  }
}
scanSecrets(worldsDir);

for (const w of warnings) console.log(`⚠ ${w}`);
for (const e of errors) console.log(`✗ ${e}`);
console.log(`\n${checked} contribution${checked === 1 ? '' : 's'} checked · ${errors.length} error${errors.length === 1 ? '' : 's'} · ${warnings.length} warning${warnings.length === 1 ? '' : 's'}`);
process.exit(errors.length ? 1 : 0);
