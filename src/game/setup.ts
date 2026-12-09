export interface Player {
  id: string;
  name: string;
  avatar: string;
}

export const NAME_LIMIT = 16;
export const NAME_WIDTH_LIMIT = 78;

export function validName(name: string, measure?: (value: string) => number): boolean {
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= NAME_LIMIT &&
    (!measure || measure(trimmed) <= NAME_WIDTH_LIMIT);
}

export function validTeamCounts(playerCount: number): number[] {
  if (!Number.isInteger(playerCount) || playerCount < 2 || playerCount > 10) {
    throw new Error('A game needs 2 to 10 players.');
  }
  return Array.from({ length: Math.max(0, Math.floor(playerCount / 2) - 1) }, (_, index) => index + 2);
}

export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) throw new Error('Random value must be in [0, 1).');
    const j = Math.floor(value * (i + 1));
    const left = result[i];
    const right = result[j];
    if (left === undefined || right === undefined) throw new Error('Cannot shuffle missing items.');
    result[i] = right;
    result[j] = left;
  }
  return result;
}

export function changeAvatar(current: string, used: readonly string[], avatars: readonly string[], random: () => number = Math.random): string {
  const available = avatars.filter(avatar => avatar !== current && !used.includes(avatar));
  if (!available.length) return current;
  const choice = shuffled(available, random)[0];
  if (!choice) throw new Error('No avatar available.');
  return choice;
}

export function makeTeams(players: Player[], count: number, random: () => number = Math.random): Player[][] {
  if (!validTeamCounts(players.length).includes(count)) throw new Error('Invalid team count.');
  if (new Set(players.map(player => player.id)).size !== players.length ||
      new Set(players.map(player => player.avatar)).size !== players.length ||
      players.some(player => !player.id || !player.name.trim() || !player.avatar)) {
    throw new Error('Players need unique IDs and avatars and nonempty names.');
  }
  const teams: Player[][] = Array.from({ length: count }, () => []);
  shuffled(players, random).forEach((player, index) => {
    const team = teams[index % count];
    if (!team) throw new Error('Team not found.');
    team.push(player);
  });
  return teams;
}
