import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../site/managed-ai.html', import.meta.url), 'utf8');
const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const whitaker = readFileSync(new URL('../site/whitaker.js', import.meta.url), 'utf8');

test('Managed AI page contains the owner-approved proposition and CTA', () => {
  assert.match(source, /Your business needs to manage AI/);
  assert.match(source, /Schedule a Secure AI Discovery Consultation/);
  assert.match(source, /Explore MSP partnership/);
});

test('Managed AI page preserves bounded service scope', () => {
  for (const copy of [
    'Secure AI Launch',
    'Managed AI Assurance',
    'AI Business Transformation',
    'MSP Partnership Program'
  ]) {
    assert.ok(source.includes(copy), `Missing service: ${copy}`);
  }
  assert.doesNotMatch(source, /guaranteed (?:risk reduction|outcome)|certified|production SaaS|autonomous approval/i);
});

test('Managed AI page keeps human authority and CyberShield proof visible', () => {
  assert.match(source, /Human authority/);
  assert.match(source, /AI-generated recommendation in/);
  assert.match(source, /defensible AI Trust Decision Record/);
});

test('MadMax MJC Trust Concierge remains a sticky interactive MJC orb', () => {
  assert.match(whitaker, /position:fixed/);
  assert.match(whitaker, /border-radius:50%/);
  assert.match(whitaker, /\/mjc-logo\.png/);
  assert.match(whitaker, /MadMax/);
  assert.match(whitaker, /Ask MadMax/);
  assert.match(whitaker, /aria-haspopup/, 'aria-haspopup is not preserved');
  assert.match(whitaker, /aria-expanded/);
  assert.match(whitaker, /Escape/);
  assert.match(source, /id="madmax-launch"/);
  assert.match(source, /id="madmax-panel"/);
  assert.match(source, /madmaxLaunch\?\.addEventListener/);
});

test('every Managed AI deliverable includes a plain-language description', () => {
  const deliverableBlocks = [...source.matchAll(/<div class="deliverables">([\s\S]*?)<\/div>/g)];
  assert.equal(deliverableBlocks.length, 3);
  for (const [, block] of deliverableBlocks) {
    const items = [...block.matchAll(/<span><strong>([^<]+)<\/strong><small>([^<]+)<\/small><\/span>/g)];
    assert.ok(items.length >= 5, 'Each service must explain at least five deliverables');
    for (const [, label, description] of items) {
      assert.ok(label.length > 2 && description.length > 20, `Incomplete deliverable detail: ${label}`);
    }
  }
});

test('Managed AI route has an explicit rewrite and same-origin document header', () => {
  assert.deepEqual(
    config.rewrites?.find((rule) => rule.source === '/managed-ai'),
    { source: '/managed-ai', destination: '/managed-ai.html' }
  );
  const headerRule = config.headers?.find((rule) => rule.source === '/managed-ai');
  const headers = new Map((headerRule?.headers || []).map(({ key, value }) => [key, value]));
  assert.equal(headers.get('Cross-Origin-Resource-Policy'), 'same-origin');
});

test('build output preserves the Managed AI page', () => {
  assert.ok(existsSync(new URL('../dist/managed-ai.html', import.meta.url)), 'Build output is missing dist/managed-ai.html');
  const built = readFileSync(new URL('../dist/managed-ai.html', import.meta.url), 'utf8');
  assert.match(built, /Secure AI Deployment & Managed AI Assurance/);
  assert.match(built, /whitaker\.js/);
});
