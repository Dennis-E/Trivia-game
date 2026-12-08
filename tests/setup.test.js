import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeTeams, shuffled, validTeamCounts } from '../src/game/setup.ts';

const players = count => Array.from({ length: count }, (_, i) => ({ id: `${i}`, name: `Player ${i}`, avatar: `avatar-${i}` }));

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

test('shuffle returns a permutation without mutating its input', () => {
  const original = [1, 2, 3];
  assert.deepEqual(shuffled(original, () => 0), [2, 3, 1]);
  assert.deepEqual(original, [1, 2, 3]);
  assert.throws(() => shuffled(original, () => 1));
});
