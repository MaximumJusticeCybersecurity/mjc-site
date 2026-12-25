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

test('Managed AI page uses the approved sitewide Sky guide', () => {
  assert.match(whitaker, /Sky \/ MJC Intelligence Guide/);
  assert.equal(source.match(/<script src="\/whitaker\.js\?v=[^"]+" defer><\/script>/g)?.length, 1);
  assert.doesNotMatch(source, /MadMax|madmax-launch|madmax-panel/);
});

test('Managed AI CTAs emit analytics events', () => {
  assert.ok(source.includes('data-event="managed_ai_discovery_clicked"'));
  assert.match(source, /querySelectorAll\('\[data-event\]'\)/);
  assert.match(source, /new CustomEvent\('mjc:analytics'/);
});

test('Partnership paths text stays readable on the dark panel', () => {
  assert.match(source, /\.msp-panel li\{[^}]*color:var\(--muted\)/);
  assert.ok(source.indexOf('.msp-panel li{') > source.indexOf('.section p,.section li{'), 'Panel list color must follow the section slate rule');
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

test('Managed AI page explains scoping and shows owner-approved budget ranges', () => {
  assert.match(source, /id="scope"/);
  assert.match(source, /Pricing is confirmed after scope review/);
  assert.match(source, /Third-party software and AI licensing/);
  for (const range of ['$2,500–$7,500 one time', '$7,500–$25,000 one time', '$1,500–$5,000 per month']) {
    assert.ok(source.includes(range), `Missing owner-approved budget range: ${range}`);
  }
  assert.match(source, /A planning guide, not a quote/);
});

test('Managed AI FAQ uses native disclosure and makes no certification claim', () => {
  const faq = source.slice(source.indexOf('id="faq"'), source.indexOf('</section>', source.indexOf('id="faq"')));
  assert.equal((faq.match(/<details><summary>/g) || []).length, 6);
  assert.match(faq, /Is this a compliance certification\?<\/summary><p>No\./);
});

test('FAQ keyboard focus outline meets 3:1 non-text contrast on the page background', () => {
  const lum = (hex) => {
    const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const outline = source.match(/\.faq summary:focus-visible\{outline:3px solid #([0-9a-f]{6})/i)?.[1];
  const paper = source.match(/--paper:#([0-9a-f]{6})/i)?.[1];
  assert.ok(outline && paper, 'FAQ focus outline and page background must be explicit hex colors');
  assert.ok(ratio(outline, paper) >= 3, `FAQ focus contrast ${ratio(outline, paper).toFixed(2)}:1 is below 3:1`);
});

test('FAQ focus reserves room for the outline and floating guide', () => {
  const rule = source.match(/\.faq summary\{[^}]*scroll-margin-block:(\d+)px (\d+)px/);
  assert.ok(rule && Number(rule[1]) >= 6 && Number(rule[2]) >= 112);
});
