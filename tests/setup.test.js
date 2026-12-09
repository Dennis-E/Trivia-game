import { test } from 'node:test';
import assert from 'node:assert/strict';
import { changeAvatar, makeTeams, shuffled, validTeamCounts, validName, NAME_WIDTH_LIMIT } from '../src/game/setup.ts';

const players = count => Array.from({ length: count }, (_, i) => ({ id: `${i}`, name: `Player ${i}`, avatar: `avatar-${i}` }));

test('new names must be nonempty and fit the setup length limit', () => {
  assert.equal(validName(''), false);
  assert.equal(validName('  '), false);
  assert.equal(validName('Ārija'), true);
  assert.equal(validName('a'.repeat(16)), true);
  assert.equal(validName('a'.repeat(17)), false);
  assert.equal(validName('Ārija', () => NAME_WIDTH_LIMIT), true);
  assert.equal(validName('MMMMMM', () => NAME_WIDTH_LIMIT + 1), false);
});

test('avatar change excludes the current and occupied avatars', () => {
  const avatars = ['fox', 'bear', 'owl', 'cat'];
  assert.equal(changeAvatar('fox', ['bear', 'owl'], avatars), 'cat');
  assert.equal(changeAvatar('fox', ['bear', 'owl', 'cat'], avatars), 'fox');
  assert.ok(['owl', 'cat'].includes(changeAvatar('fox', ['bear'], avatars, () => 0)));
});

test('only team counts with at least two people per team are offered', () => {
  assert.deepEqual(validTeamCounts(2), []);
  assert.deepEqual(validTeamCounts(6), [2, 3]);
  assert.deepEqual(validTeamCounts(10), [2, 3, 4, 5]);
  assert.throws(() => validTeamCounts(11));
});

test('teams are balanced and every player is assigned exactly once', () => {
  for (const [count, teamCount, sizes] of [[6, 3, [2, 2, 2]], [7, 3, [3, 2, 2]]]) {
    const teams = makeTeams(players(count), teamCount, () => 0.5);
    assert.deepEqual(teams.map(team => team.length), sizes);
    assert.deepEqual(teams.flat().map(player => player.id).sort(), players(count).map(player => player.id).sort());
  }
  assert.throws(() => makeTeams(players(3), 2));
});

test('all offered team counts assign every player exactly once with balanced sizes', () => {
  for (let count = 2; count <= 10; count++) {
    for (const teamCount of validTeamCounts(count)) {
      const teams = makeTeams(players(count), teamCount, () => 0.37);
      assert.equal(teams.length, teamCount);
      assert.ok(teams.every(team => team.length >= 2));
      const sizes = teams.map(team => team.length);
      assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
      assert.deepEqual(teams.flat().map(player => player.id).sort(), players(count).map(player => player.id).sort());
    }
  }
});

test('teams reject duplicate IDs or avatars and blank names', () => {
  const duplicateId = players(4);
  duplicateId[1].id = duplicateId[0].id;
  assert.throws(() => makeTeams(duplicateId, 2));
  const duplicateAvatar = players(4);
  duplicateAvatar[1].avatar = duplicateAvatar[0].avatar;
  assert.throws(() => makeTeams(duplicateAvatar, 2));
  const blankName = players(4);
  blankName[0].name = '  ';
  assert.throws(() => makeTeams(blankName, 2));
});

test('shuffle returns a permutation without mutating its input', () => {
  const original = [1, 2, 3];
  assert.deepEqual(shuffled(original, () => 0), [2, 3, 1]);
  assert.deepEqual(original, [1, 2, 3]);
  assert.throws(() => shuffled(original, () => 1));
});
