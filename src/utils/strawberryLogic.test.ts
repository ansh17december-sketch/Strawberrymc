import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateVoteProgress,
  validateApplicationForm,
  validateMinecraftUsername,
} from './strawberryLogic';

test('validateMinecraftUsername enforces Java and Bedrock rules', () => {
  assert.equal(validateMinecraftUsername('', 'java').valid, false);
  assert.equal(validateMinecraftUsername('ab', 'java').valid, false);
  assert.equal(validateMinecraftUsername('Berry_King1', 'java').valid, true);

  const bedrock = validateMinecraftUsername('SnowPlayer', 'bedrock');
  assert.equal(bedrock.valid, true);
  assert.equal(bedrock.normalized, '.SnowPlayer');
});

test('calculateVoteProgress unlocks holiday and mega vote bonuses at thresholds', () => {
  const early = calculateVoteProgress([1, 2]);
  assert.equal(early.claimedCount, 2);
  assert.equal(early.totalKeysEarned, 2);
  assert.equal(early.holidayBonusUnlocked, false);

  const fourVotes = calculateVoteProgress([1, 2, 3, 4, 4]);
  assert.equal(fourVotes.claimedCount, 4);
  assert.equal(fourVotes.holidayBonusUnlocked, true);
  assert.equal(fourVotes.totalKeysEarned, 5);

  const allSix = calculateVoteProgress([1, 2, 3, 4, 5, 6]);
  assert.equal(allSix.megaBundleUnlocked, true);
  assert.equal(allSix.totalKeysEarned, 8);
});

test('validateApplicationForm checks required fields and media channel URL', () => {
  const invalidMedia = validateApplicationForm({
    trackId: 'media',
    username: 'BerryCreator',
    discordTag: 'berrycreator',
    age: '16',
    portfolioOrChannel: '',
    motivation: 'I love recording videos on StrawberryMC with friends.',
  });
  assert.equal(invalidMedia.valid, false);
  assert.ok(invalidMedia.errors.portfolioOrChannel);

  const validHelper = validateApplicationForm({
    trackId: 'helper',
    username: 'BerryHelper',
    discordTag: 'berryhelper',
    age: '17',
    portfolioOrChannel: '',
    motivation: 'I play daily on Earth SMP and enjoy helping new players learn claims.',
  });
  assert.equal(validHelper.valid, true);
});
