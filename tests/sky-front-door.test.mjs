import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const sky = readFileSync(new URL('../site/whitaker.js', import.meta.url), 'utf8');
const tts = readFileSync(new URL('../site/whitaker-server-tts-client.js', import.meta.url), 'utf8');
const legacyWidget = readFileSync(new URL('../site/whitaker-widget.js', import.meta.url), 'utf8');

test('Sky is the visible public intelligence guide', () => {
  assert.match(sky, /Sky is the MJC Intelligence Guide/);
  assert.match(sky, /launch\.textContent = 'Ask Sky'/);
  assert.match(sky, /aria-label', 'Sky MJC Intelligence Guide'/);
  assert.doesNotMatch(sky, /Ask Whitaker/);
  assert.match(legacyWidget, /launch\.textContent = 'Ask Sky'/);
  assert.doesNotMatch(legacyWidget, /Ask Whitaker/);
});

test('voice preview exposes installed browser choices and avoids the server delay', () => {
  assert.match(sky, /data-sky-voice/);
  assert.match(sky, /Listen to this device voice/);
  assert.match(sky, /Not the recorded Sky voice/);
  assert.match(sky, /Vercel hosting does not replace or limit them/);
  assert.match(sky, /MJC Intelligence Guide/);
  assert.match(sky, /options\.need/);
  assert.match(sky, /value="\$\{esc\(S\.freeTextNeed\)\}"/);
  assert.match(tts, /originalSpeak\(utterance\);\s*checkStatus\(\)/);
  assert.doesNotMatch(tts, /await checkStatus\(\)\s*;\s*if \(!available\)/);
});

test('Sky retains private-data boundaries and human handoff', () => {
  assert.match(sky, /Do not share passwords, secrets, private keys/);
  assert.match(sky, /Challenge One AI Recommendation/);
  assert.match(sky, /Schedule a Scope Conversation/);
  assert.match(sky, /Agent: Sky/);
});
