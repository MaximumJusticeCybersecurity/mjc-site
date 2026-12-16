import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const homepage = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
const capabilitiesPage = readFileSync(new URL('../site/capabilities.html', import.meta.url), 'utf8');
const contactPage = readFileSync(new URL('../site/contact.html', import.meta.url), 'utf8');
const catalog = JSON.parse(readFileSync(new URL('../site/capabilities.json', import.meta.url), 'utf8'));
const sitemap = readFileSync(new URL('../site/sitemap.xml', import.meta.url), 'utf8');
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

test('homepage presents the three owner-approved capability pathways and actions', () => {
  for (const text of [
    'Intelligence you can trust.',
    'Decisions you can defend.',
    'Ask Sky',
    'What are you trying to protect, improve, or decide?',
    'Challenge One AI Recommendation',
    'Experience the Brain',
    'Meet Dr. Max Justice'
  ]) {
    assert.ok(homepage.includes(text), `Missing homepage requirement: ${text}`);
  }

  assert.match(homepage, /data-pathway="intelligence"/);
  assert.match(homepage, /data-pathway="assurance"/);
  assert.match(homepage, /data-pathway="leadership"/);
  assert.match(homepage, /dr-max-justice-capitol-4x5\.jpg/);
  assert.match(homepage, /dr-max-justice-capitol-square\.jpg/);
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
  assert.match(homepage, /What are you trying to protect, improve, or decide/);
});

test('homepage preserves navigation targets used by the Brain demo', () => {
  for (const target of ['cybershield', 'vciso', 'governance', 'max', 'local-digital-brain']) {
    assert.match(homepage, new RegExp(`(?:id="${target}"|id=['"]${target}['"])`), `Missing #${target} target`);
  }
  assert.match(homepage, /<a id="vciso" class="portrait-block"/);
  assert.match(homepage, /<div id="governance" class="leadership-copy"/);
  assert.doesNotMatch(homepage, /<span[^>]+(?:id="vciso"|id="governance")[^>]*>/);
});

test('machine-readable catalog distinguishes capability status and evidence boundaries', () => {
  assert.equal(catalog.capabilityFamilies.length, 3);
  assert.ok(catalog.capabilities.length >= 9);

  const byId = new Map(catalog.capabilities.map((capability) => [capability.id, capability]));
  assert.equal(byId.get('cybershield').status, 'current-proof-engine');
  assert.equal(byId.get('mjc-brain').status, 'controlled-public-demonstration');
  assert.equal(byId.get('sky').status, 'public-information-guide');
  assert.equal(byId.get('core').status, 'public-details-limited');
  assert.equal(byId.get('trust-model').status, 'preserved-or-future-context');
  assert.equal(catalog.organization.humanFrontDoor, 'Sky, the MJC Intelligence Guide');
  assert.equal(catalog.organization.primaryConversionOffer, 'Challenge One AI Recommendation');
  assert.ok(catalog.prohibitedInferences.length >= 5);
});

test('capabilities and contact routes keep public scope and next steps explicit', () => {
  assert.match(capabilitiesPage, /What MJC offers today/);
  assert.match(capabilitiesPage, /Public product details are limited/);
  assert.match(capabilitiesPage, /fictional company records/);
  assert.match(capabilitiesPage, /Three-Minute Vendor-Risk Demonstration/);
  assert.match(capabilitiesPage, /AI and agent governance/);
  assert.match(contactPage, /Start with your mission, not a form/);
  assert.match(contactPage, /Please do not email passwords/);
  assert.match(contactPage, /Challenge One AI Recommendation/);
  assert.doesNotMatch(`${capabilitiesPage}\n${contactPage}`, /internal route|build detail|qa checklist|owner review/i);

  const rewrites = new Map(vercel.rewrites.map((route) => [route.source, route.destination]));
  assert.equal(rewrites.get('/capabilities'), '/capabilities.html');
  assert.equal(rewrites.get('/contact'), '/contact.html');
});

test('discovery files expose the homepage, catalog, and preserved public routes', () => {
  for (const route of [
    'https://app.maximumjusticecybersecurity.com/',
    '/capabilities</loc>',
    '/contact</loc>',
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

test('homepage source loads the Sky runtime so Ask Sky works in source previews', () => {
  assert.equal(homepage.match(/<script src="\/whitaker\.js\?v=[^"]+" defer><\/script>/g)?.length, 1);

  const builtUrl = new URL('../dist/index.html', import.meta.url);
  if (existsSync(builtUrl)) {
    const built = readFileSync(builtUrl, 'utf8');
    assert.equal(built.match(/whitaker\.js/g)?.length, 1, 'Built homepage must load the Sky runtime exactly once');
  }
});
