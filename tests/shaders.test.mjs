import test from 'node:test';
import assert from 'node:assert';
import fs from 'fs';
import path from 'path';

test('ShaderForge: shader presets and FastAPI backend files exist and are valid', () => {
  const shadersFile = fs.readFileSync(path.resolve('lib/shaders.ts'), 'utf8');
  assert.ok(shadersFile.includes('liquid-aurora'));
  assert.ok(shadersFile.includes('chromatic-prism'));
  assert.ok(shadersFile.includes('obsidian-dither'));
  assert.ok(shadersFile.includes('kinetic-warp-grid'));
  assert.ok(shadersFile.includes('solaris-plasma'));
  assert.ok(shadersFile.includes('cyber-phosphor'));

  const fastApiFile = fs.readFileSync(path.resolve('backend/main.py'), 'utf8');
  assert.ok(fastApiFile.includes('FastAPI'));
  assert.ok(fastApiFile.includes('/api/presets'));
  assert.ok(fastApiFile.includes('/api/export'));
});
