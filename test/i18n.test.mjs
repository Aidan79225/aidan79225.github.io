import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withLocale } from '../src/lib/i18n.ts';

test('prefixes internal paths under /en/', () => {
  assert.equal(withLocale('en', '/tools/'), '/en/tools/');
  assert.equal(withLocale('zh-hant', '/tools/'), '/tools/');
});

test('leaves absolute URLs untouched under /en/', () => {
  assert.equal(withLocale('en', 'https://block6.aidan.tw/'), 'https://block6.aidan.tw/');
});
