import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SITE_CONFIG } from '../data/strawberryData';
import { determineAccountRole, mergeSiteConfig } from './siteConfigLogic';

test('determineAccountRole assigns owner strictly to first account or matching ownerUid', () => {
  assert.equal(
    determineAccountRole({ ownerExists: false, ownerUid: null, currentUid: 'uid-first' }),
    'owner'
  );
  assert.equal(
    determineAccountRole({ ownerExists: true, ownerUid: 'uid-first', currentUid: 'uid-first' }),
    'owner'
  );
  assert.equal(
    determineAccountRole({ ownerExists: true, ownerUid: 'uid-first', currentUid: 'uid-second' }),
    'member'
  );
});

test('mergeSiteConfig sanitizes partial overrides, hex colors, and array limits', () => {
  const merged = mergeSiteConfig({
    brand: {
      ...DEFAULT_SITE_CONFIG.brand,
      name: '  FrostBerry MC  ',
      playersOnline: -25,
    },
    theme: {
      ...DEFAULT_SITE_CONFIG.theme,
      primaryColor: 'not-a-hex',
      secondaryColor: '#22C55E',
      snowIntensity: 'blizzard',
    },
    home: {
      ...DEFAULT_SITE_CONFIG.home,
      javaSteps: Array.from({ length: 12 }, (_, i) => `Step ${i + 1}`),
    },
  });

  assert.equal(merged.brand.name, 'FrostBerry MC');
  assert.equal(merged.brand.playersOnline, 0);
  assert.equal(merged.theme.primaryColor, DEFAULT_SITE_CONFIG.theme.primaryColor);
  assert.equal(merged.theme.secondaryColor, '#22c55e');
  assert.equal(merged.theme.snowIntensity, 'blizzard');
  assert.equal(merged.home.javaSteps.length, 8);
});
