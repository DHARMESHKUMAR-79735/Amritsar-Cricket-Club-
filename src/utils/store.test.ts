import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PRODUCTS } from '../data/catalog';
import {
  buildWhatsAppLink,
  filterProducts,
  formatInr,
  getTopFiveProducts,
  isValidImageUrl,
  nextSlideIndex,
  prevSlideIndex,
  toggleProductTop5,
  validateImageUploadFile,
  validateProductInput,
  verifyAdminPin,
} from './store';

test('formatInr formats Indian rupee prices correctly', () => {
  assert.equal(formatInr(3499), '₹3,499');
  assert.equal(formatInr(125000), '₹1,25,000');
  assert.equal(formatInr(Number.NaN), '₹0');
});

test('buildWhatsAppLink targets Amritsar Cricket Club number with encoded text', () => {
  const url = buildWhatsAppLink('Sat Sri Akal Ji! Bat enquiry.');
  assert.ok(url.startsWith('https://wa.me/919069191313?text='));
  assert.ok(url.includes('Sat%20Sri%20Akal%20Ji!'));
});

test('slide index helpers cycle safely across single and multiple images', () => {
  assert.equal(nextSlideIndex(0, 2), 1);
  assert.equal(nextSlideIndex(1, 2), 0);
  assert.equal(nextSlideIndex(0, 1), 0);
  assert.equal(nextSlideIndex(0, 0), 0);
  assert.equal(prevSlideIndex(0, 3), 2);
  assert.equal(prevSlideIndex(2, 3), 1);
  assert.equal(prevSlideIndex(0, 1), 0);
});

test('filterProducts filters by category and search query', () => {
  assert.equal(filterProducts(INITIAL_PRODUCTS, 'All').length, 6);
  assert.equal(filterProducts(INITIAL_PRODUCTS, 'Bats').length, 1);
  assert.equal(filterProducts(INITIAL_PRODUCTS, 'All', 'titanium').length, 1);
  assert.equal(filterProducts(INITIAL_PRODUCTS, 'Gloves', 'titanium').length, 0);
});

test('getTopFiveProducts caps results at 5 featured products', () => {
  const extra = [...INITIAL_PRODUCTS, { ...INITIAL_PRODUCTS[0], id: 'bat-extra', isTop5: true }];
  assert.equal(getTopFiveProducts(extra).length, 5);
});

test('validateProductInput rejects missing name and non-positive prices', () => {
  assert.equal(
    validateProductInput({ name: '   ', brand: 'SS', category: 'Bats', priceInr: '1999' }).valid,
    false
  );
  assert.equal(
    validateProductInput({ name: 'Pro Bat', brand: 'SS', category: 'Bats', priceInr: '-50' }).valid,
    false
  );
  assert.equal(
    validateProductInput({ name: 'Pro Bat', brand: 'SS', category: 'Bats', priceInr: 'abc' }).valid,
    false
  );
  const ok = validateProductInput({
    name: 'English Willow Reserve Bat',
    brand: 'SG',
    category: 'Bats',
    priceInr: '5999',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.product?.priceInr, 5999);
});

test('isValidImageUrl allows root-relative assets, http/https URLs, and safe base64 images', () => {
  assert.equal(isValidImageUrl('/src/assets/images/test.jpg'), true);
  assert.equal(isValidImageUrl('https://example.com/bat.jpg'), true);
  assert.equal(isValidImageUrl('data:image/png;base64,iVBORw0KGgo='), true);
  assert.equal(isValidImageUrl('javascript:alert(1)'), false);
  assert.equal(isValidImageUrl('data:text/html;base64,PHNjcmlwdD4='), false);
  assert.equal(isValidImageUrl(''), false);
});

test('validateImageUploadFile checks MIME type and max upload size', () => {
  assert.equal(validateImageUploadFile({ type: 'image/jpeg', size: 500_000 }), null);
  assert.ok(validateImageUploadFile({ type: 'application/pdf', size: 1000 }));
  assert.ok(validateImageUploadFile({ type: 'image/png', size: 2_000_000 }));
});

test('verifyAdminPin validates PIN accurately', () => {
  assert.equal(verifyAdminPin('1313'), true);
  assert.equal(verifyAdminPin(' 1313 '), true);
  assert.equal(verifyAdminPin('0000'), false);
});

test('toggleProductTop5 enforces 5-item cap cleanly', () => {
  const blocked = toggleProductTop5(INITIAL_PRODUCTS, 'acc-2');
  assert.ok(blocked.warning);
  assert.equal(blocked.products.find((p) => p.id === 'acc-2')?.isTop5, false);

  const removed = toggleProductTop5(INITIAL_PRODUCTS, 'bat-1');
  assert.equal(removed.warning, undefined);
  assert.equal(removed.products.find((p) => p.id === 'bat-1')?.isTop5, false);

  const added = toggleProductTop5(removed.products, 'acc-2');
  assert.equal(added.warning, undefined);
  assert.equal(added.products.find((p) => p.id === 'acc-2')?.isTop5, true);
});
