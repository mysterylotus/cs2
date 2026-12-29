import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canBuy, clothing, incense, isPaymentLink, playerUrl, tracks, type ClothingItem, type Seller } from '../src/data/shop.ts';
import { breathAt, formatClock, secondsLeft } from '../src/meditation.ts';

const item: ClothingItem = { slug: 'x', name: 'X', description: '', sizes: ['M'], price: 30, image: '/x.jpg', paymentLink: 'https://buy.stripe.com/abc' };
const seller: Seller = { name: 'S', email: 's@example.com', address: 'A', delivery: 'D', returns: 'R' };

test('a complete item from a complete seller can be bought', () => assert.equal(canBuy(item, seller), true));

test('anything missing keeps an item at coming soon', () => {
  for (const key of ['price', 'image', 'paymentLink'] as const) assert.equal(canBuy({ ...item, [key]: undefined }, seller), false, key);
  for (const key of ['address', 'delivery', 'returns'] as const) assert.equal(canBuy(item, { ...seller, [key]: undefined }), false, key);
});

test('only real Stripe links count, and test links only when allowed', () => {
  for (const bad of ['http://buy.stripe.com/a', 'https://buy.stripe.com.evil.com/a', 'https://buy.stripe.com/', 'javascript:alert(1)', 'nope']) assert.equal(isPaymentLink(bad), false, bad);
  assert.equal(isPaymentLink('https://buy.stripe.com/test_abc'), false);
  assert.equal(isPaymentLink('https://buy.stripe.com/test_abc', true), true);
});

test('players come from known providers and never autoplay', () => {
  const url = (embedUrl: string) => playerUrl({ title: 't', detail: 'd', embedUrl });
  assert.equal(url('https://www.youtube.com/embed/abc?autoplay=1'), 'https://www.youtube-nocookie.com/embed/abc');
  assert.match(url('https://w.soundcloud.com/player/?url=x&auto_play=true')!, /auto_play=false/);
  assert.equal(url('https://example.com/embed'), null);
  assert.equal(url('javascript:alert(1)'), null);
});

test('every listed track has a working kind of player', () => {
  for (const track of tracks) assert.ok(playerUrl(track), track.title);
});

test('incense links go to Lotus Zen and pairings exist', () => {
  for (const pick of incense) assert.equal(new URL(pick.url).hostname, 'lotuszenincense.co.uk');
  for (const piece of clothing) if (piece.pairsWith) assert.ok(incense.some((pick) => pick.slug === piece.pairsWith));
});

test('breathing moves through in, hold and out, then repeats', () => {
  assert.deepEqual([0, 3999, 4000, 6000, 11999, 12000].map((ms) => breathAt(ms).label), ['Breathe in', 'Breathe in', 'Hold', 'Breathe out', 'Breathe out', 'Breathe in']);
  assert.equal(breathAt(0).count, 4);
  assert.equal(breathAt(11999).count, 1);
});

test('the timer stops at zero, even when checked late', () => {
  assert.equal(secondsLeft(10_000, 9_001), 1);
  assert.equal(secondsLeft(10_000, 10_000), 0);
  assert.equal(secondsLeft(10_000, 99_000), 0);
  assert.equal(formatClock(300), '5:00');
  assert.equal(formatClock(65), '1:05');
});
