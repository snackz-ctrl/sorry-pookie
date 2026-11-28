import test from 'node:test';
import assert from 'node:assert/strict';
import { APOLOGY_DATA, getPromiseById, formatLoveResponse } from './apologyData';

test('APOLOGY_DATA contains correct recipient and sender identities', () => {
  assert.equal(APOLOGY_DATA.recipient.name, 'Nisha');
  assert.equal(APOLOGY_DATA.recipient.nickname, 'Pookie');
  assert.equal(APOLOGY_DATA.sender.nickname, 'Bandar');
});

test('APOLOGY_DATA has all 4 required promises from PRD', () => {
  assert.equal(APOLOGY_DATA.promises.length, 4);
  const titles = APOLOGY_DATA.promises.map((p) => p.title);
  assert.deepEqual(titles, [
    'More Little Moments',
    'Better Communication',
    'Your Feelings Matter',
    'More Love, Less Distance',
  ]);
});

test('getPromiseById retrieves the correct promise card data', () => {
  const promise1 = getPromiseById('promise-1');
  assert.ok(promise1);
  assert.equal(promise1?.title, 'More Little Moments');
  assert.match(promise1?.promise || '', /intentional time/);

  const nonExistent = getPromiseById('promise-999');
  assert.equal(nonExistent, undefined);
});

test('APOLOGY_DATA has 4 cute floating badges for the photo', () => {
  assert.equal(APOLOGY_DATA.apology.badges.length, 4);
  const badgeTexts = APOLOGY_DATA.apology.badges.map((b) => b.text);
  assert.ok(badgeTexts.includes('Your guilty Bandar 🐒'));
  assert.ok(badgeTexts.includes("Pookie's certified idiot"));
  assert.ok(badgeTexts.includes('Currently regretting everything'));
  assert.ok(badgeTexts.includes('Please forgive this cute fool'));
});

test('formatLoveResponse formats appropriate responses based on forgiveness status', () => {
  const forgivenText = formatLoveResponse('forgiven');
  assert.match(forgivenText, /I forgive you/);

  const needsTimeText = formatLoveResponse('needs_time');
  assert.match(needsTimeText, /still need a little time/);
});
