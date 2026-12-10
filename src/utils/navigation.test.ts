import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOTER_NAV_LINKS,
  HEADER_NAV_LINKS,
  computeSectionScrollTop,
  resolveSectionIdFromHref,
} from './navigation';

test('resolveSectionIdFromHref extracts target ids from hash links', () => {
  assert.equal(resolveSectionIdFromHref('#rooms'), 'rooms');
  assert.equal(resolveSectionIdFromHref('#our-story'), 'our-story');
  assert.equal(resolveSectionIdFromHref('#'), null);
  assert.equal(resolveSectionIdFromHref('/about'), null);
});

test('computeSectionScrollTop accounts for sticky header height and resets home to 0', () => {
  assert.equal(computeSectionScrollTop(64, 64, 'home'), 0);
  assert.equal(computeSectionScrollTop(900, 64, 'about'), 836);
  assert.equal(computeSectionScrollTop(40, 64, 'about'), 0);
});

test('header and footer navigation links resolve to unique, non-empty section ids', () => {
  const headerIds = HEADER_NAV_LINKS.map((l) => resolveSectionIdFromHref(l.href));
  const footerIds = FOOTER_NAV_LINKS.map((l) => resolveSectionIdFromHref(l.href));

  assert.equal(headerIds.every((id, i) => id === HEADER_NAV_LINKS[i].id), true);
  assert.equal(footerIds.every((id, i) => id === FOOTER_NAV_LINKS[i].id), true);
  assert.equal(headerIds.includes('amenities'), true);
  assert.equal(footerIds.includes('amenities'), true);
  assert.equal(new Set(headerIds).size, HEADER_NAV_LINKS.length);
  assert.equal(new Set(footerIds).size, FOOTER_NAV_LINKS.length);
});
