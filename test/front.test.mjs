import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_FILES } from '../tools/pack.mjs';

const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test("the agent's own front: the three facts - kept and forgotten, comes into view by itself, no context limit", () => {
  const front = fs.readFileSync(path.join(here, 'brain-front.md'), 'utf8');
  assert.match(front, /is kept in your\s+memory/);
  assert.match(front, /what was used least is forgotten/);
  assert.match(front, /comes into view by itself/);
  assert.match(front, /no length limit/);
  // (12-10) what it is and has, no instruction on how to behave
  for (const s of [/never refuse/, /rather than guess/, /call the\s+tool again/, /read all of it/]) assert.doesNotMatch(front, s);
  assert.ok(front.length < 800, 'the front stays short: it is read at the start of every conversation');
});

test('the front ships and is the default persona', () => {
  assert.ok(APP_FILES.includes('brain-front.md'));
  const start = fs.readFileSync(path.join(here, 'start.mjs'), 'utf8');
  assert.match(start, /path\.join\(here, 'brain-front\.md'\)/);
  assert.match(start, /personaFile !== 'none'/);
});
