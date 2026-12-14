import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const homepage = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
const catalog = JSON.parse(readFileSync(new URL('../site/capabilities.json', import.meta.url), 'utf8'));
const sitemap = readFileSync(new URL('../site/sitemap.xml', import.meta.url), 'utf8');

test('homepage presents the three owner-approved capability pathways and actions', () => {
  for (const text of [
    'Intelligence you can trust.',
    'Decisions you can defend.',
    'Ask Sky where to start',
    'What are you trying to protect, improve, or decide?',
    'Experience the Brain',
    'Challenge one AI recommendation',
    'Meet Dr. Max Justice'
  ]) {
    assert.ok(homepage.includes(text), `Missing homepage requirement: ${text}`);
  }

  assert.match(homepage, /data-pathway="intelligence"/);
  assert.match(homepage, /data-pathway="assurance"/);
  assert.match(homepage, /data-pathway="leadership"/);
  assert.match(homepage, /dr-max-justice-capitol-clean\.png/);
  assert.match(homepage, /aria-label="Meet Dr\. Max Justice and view his profile"/);
  assert.match(homepage, /data-sky-brief/);
  assert.match(homepage, /Technology guidance accountable to your mission/);
});

test('homepage preserves CyberShield evidence and human-authority boundaries', () => {
  assert.match(homepage, /Claims/);
  assert.match(homepage, /Evidence/);
  assert.match(homepage, /Risk If Wrong/);
  assert.match(homepage, /AI Trust Decision Record/);
  assert.match(homepage, /Human authority stays human\./);
  assert.doesNotMatch(homepage, /(?:MJC|CyberShield) autonomously approves/i);
});

test('homepage evidence rows and capability cards remain actionable', () => {
  assert.match(homepage, /<li><a href="\/ai-decision-assurance">/);
  assert.match(homepage, /class="case-state">Review/);
  assert.match(homepage, /data-sky-open/);
  assert.match(homepage, /What do you need to decide, protect, or improve next/);
});

test('machine-readable catalog distinguishes capability status and evidence boundaries', () => {
  assert.equal(catalog.capabilityFamilies.length, 3);
  assert.ok(catalog.capabilities.length >= 9);

  const byId = new Map(catalog.capabilities.map((capability) => [capability.id, capability]));
  assert.equal(byId.get('cybershield').status, 'current-proof-engine');
  assert.equal(byId.get('mjc-brain').status, 'controlled-public-demonstration');
  assert.equal(byId.get('core').status, 'public-details-limited-owner-review');
  assert.equal(byId.get('trust-model').status, 'preserved-or-future-context');
  assert.ok(catalog.prohibitedInferences.length >= 5);
});

test('discovery files expose the homepage, catalog, and preserved public routes', () => {
  for (const route of [
    'https://app.maximumjusticecybersecurity.com/',
    '/capabilities.json',
    '/brain-demo',
    '/ai-decision-assurance',
    '/local-digital-brain-guide',
    '/msp',
    '/llms.txt'
  ]) {
    assert.ok(sitemap.includes(route), `Missing sitemap route: ${route}`);
  }

  assert.ok(existsSync(new URL('../site/llms.txt', import.meta.url)));
  assert.ok(existsSync(new URL('../site/robots.txt', import.meta.url)));
});
