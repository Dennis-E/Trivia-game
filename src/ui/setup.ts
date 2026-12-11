import { changeAvatar, makeTeams, shuffled, validName, validTeamCounts, NAME_LIMIT } from '../game/setup.ts';
import type { Player } from '../game/setup.ts';
import type { LanguagePreference, Mode, Party } from '../game/types.ts';
import { label, setLanguagePreference } from './text.ts';
import { colors } from './colors.ts';

const avatars = ['🦊', '🚀', '🌵', '🐼', '🤖', '🍕', '🦉', '👑', '🌈', '🐸', '🎸', '🍉', '🐙', '🧙', '🌻', '🦄', '⚽', '🍄', '🐧', '🎩', '🐢', '🎃', '🍓', '🐬'] as const;
interface LineupParty { name: string; symbol: string; members: Player[] }

function button(en: string, lv: string, handler: () => void, className = 'secondary'): HTMLButtonElement {
  const result = document.createElement('button');
  result.type = 'button';
  result.className = className;
  result.append(label(en, lv));
  result.addEventListener('click', handler);
  return result;
}

function text(tag: 'p' | 'h1' | 'h2', en: string, lv: string, className = ''): HTMLElement {
  const result = document.createElement(tag);
  result.className = className;
  result.append(label(en, lv));
  return result;
}

export function showSetup(
  root: HTMLElement,
  onStart: (parties: Party[], mode: Mode, language: LanguagePreference) => void,
  group?: Player[],
  initialLanguage: LanguagePreference = 'both',
  onLanguageChange: (language: LanguagePreference) => void = () => undefined,
): void {
  let language = initialLanguage;
  setLanguagePreference(language);
  const nameError = (): HTMLElement => label(
    `Names must contain 1–${NAME_LIMIT} characters.`,
    `Vārdiem jābūt 1–${NAME_LIMIT} rakstzīmju gariem.`);
  let players: Player[] = group?.map((player, index) => ({ ...player, id: String(index) })) ?? [
    { id: '0', name: '', avatar: avatars[0] }, { id: '1', name: '', avatar: avatars[1] },
  ];
  let nextId = players.length;
  let teamCount = 0;
  let lineup: LineupParty[] = [];

  function shell(en: string, lv: string): HTMLElement {
    root.replaceChildren();
    const header = document.createElement('header');
    header.className = 'hero';
    const brand = document.createElement('h1');
    brand.append(label('Trivia Party', 'Viktorīnas ballīte'));
    header.append(brand, text('p', en, lv, 'subtitle'));
    const body = document.createElement('section');
    body.className = 'panel';
    root.append(header, body);
    const languageLabel = document.createElement('label');
    languageLabel.className = 'language-choice';
    languageLabel.append(label('Language', 'Valoda'));
    const languageSelect = document.createElement('select');
    languageSelect.setAttribute('aria-label', 'Language, valoda');
    for (const [value, name] of [
      ['en', 'English / Angļu'],
      ['lv', 'Latvian / Latviešu'],
      ['both', 'Both / Abas'],
    ] as const) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = name;
      languageSelect.append(option);
    }
    languageSelect.value = language;
    languageSelect.addEventListener('change', () => {
      language = languageSelect.value as LanguagePreference;
      setLanguagePreference(language);
      onLanguageChange(language);
    });
    languageLabel.append(languageSelect);
    header.append(languageLabel);
    return body;
  }

  function addPlayer(): Player | undefined {
    if (players.length >= 10) return undefined;
    const avatar = avatars.find(item => !players.some(player => player.avatar === item));
    if (!avatar) throw new Error('No unused avatar is available.');
    const player = { id: String(nextId++), name: '', avatar };
    players.push(player);
    return player;
  }

  function showPlayers(): void {
    const body = shell(
      'A trivia game for 2–10 players. Add names, then choose individual or team play.',
      'Viktorīnas spēle 2–10 spēlētājiem. Pievienojiet vārdus, pēc tam izvēlieties individuālu vai komandu spēli.',
    );
    const heading = document.createElement('div');
    heading.className = 'player-heading';
    heading.append(document.createElement('span'), label('Name', 'Vārds'), label('Avatar', 'Tēls'));
    const list = document.createElement('div');
    list.className = 'players';
    const error = document.createElement('p');
    error.className = 'error';
    error.setAttribute('role', 'alert');
    function appendRow(player: Player, index: number): void {
      const row = document.createElement('div');
      row.className = 'player-row';
      const number = document.createElement('strong');
      number.textContent = `${index + 1}.`;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = player.name;
      input.autocomplete = 'off';
      input.setAttribute('aria-label', `Name ${index + 1}, vārds ${index + 1}`);
      input.addEventListener('input', () => {
        player.name = input.value;
        error.replaceChildren();
      });
      const avatar = document.createElement('div');
      avatar.className = 'avatar-picker';
      const picture = document.createElement('span');
      picture.className = 'avatar';
      picture.textContent = player.avatar;
      const change = button('Change', 'Mainīt', () => {
        player.avatar = changeAvatar(player.avatar, players.filter(item => item.id !== player.id).map(item => item.avatar), avatars);
        picture.textContent = player.avatar;
      });
      change.setAttribute('aria-label', `Change avatar for player ${index + 1}, mainīt tēlu spēlētājam ${index + 1}`);
      change.disabled = avatars.every(item => item === player.avatar || players.some(other => other.id !== player.id && other.avatar === item));
      avatar.append(picture, change);
      row.append(number, input, avatar);
      list.append(row);
    }
    players.forEach(appendRow);
    const add = button(
      players.length < 10 ? `Add player (${players.length}/10)` : 'Maximum 10 players',
      players.length < 10 ? `Pievienot spēlētāju (${players.length}/10)` : 'Maksimums 10 spēlētāji',
      () => {
        const player = addPlayer();
        if (!player) return;
        appendRow(player, players.length - 1);
        list.querySelector<HTMLInputElement>(`.player-row:nth-child(${players.length}) input`)?.focus();
        add.disabled = players.length >= 10;
        add.replaceChildren(label(
          players.length < 10 ? `Add player (${players.length}/10)` : 'Maximum 10 players',
          players.length < 10 ? `Pievienot spēlētāju (${players.length}/10)` : 'Maksimums 10 spēlētāji'));
      });
    add.disabled = players.length >= 10;
    const next = button('Start game', 'Sākt spēli', () => {
      const filled = players.filter(player => player.name.trim()).map(player => ({ ...player, name: player.name.trim() }));
      if (filled.length < 2) {
        error.replaceChildren(label('Enter at least two names.', 'Ierakstiet vismaz divus vārdus.'));
        return;
      }
      if (filled.some(player => !validName(player.name))) {
        error.replaceChildren(nameError());
        return;
      }
      players = filled;
      showSettings();
    }, 'primary');
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(add, next);
    body.append(text('h2', 'Add players', 'Pievienojiet spēlētājus'));
    body.append(text('p', 'Enter 2–10 names. Long names wrap; they are not rejected for their visual width.', 'Ievadiet 2–10 vārdus. Garie vārdi tiek aplauzti, nevis noraidīti to platuma dēļ.'));
    body.append(heading, list, error, actions);
  }

  function showSettings(): void {
    const body = shell('Choose the way your group will play.', 'Izvēlieties, kā spēlēs jūsu grupa.');
    const choices = document.createElement('div');
    choices.className = 'competition';
    body.append(text('h2', 'Choose how to play', 'Izvēlieties spēles veidu'));
    body.append(text('p', 'Play individually, or choose a listed team count. Every team has at least two players; the next screen lets you name each team.', 'Spēlējiet individuāli vai izvēlieties norādīto komandu skaitu. Katrā komandā ir vismaz divi spēlētāji; nākamajā ekrānā varēsiet tās nosaukt.'));
    const counts = [0, ...validTeamCounts(players.length)];
    for (const count of counts) {
      const option = button(count === 0 ? 'Individual play' : `${count} teams of ${Math.floor(players.length / count)}–${Math.ceil(players.length / count)}`,
        count === 0 ? 'Individuāli' : `${count} komandas pa ${Math.floor(players.length / count)}–${Math.ceil(players.length / count)}`, () => { teamCount = count; makeLineup(); }, 'primary');
      choices.append(option);
    }
    body.append(choices);
  }

  function makeLineup(): void {
    const parties = teamCount === 0
      ? players.map(player => ({ name: player.name, symbol: player.avatar, members: [player] }))
      : makeTeams(players, teamCount).map((members, index) => ({
          name: `Team ${index + 1}`, symbol: ['✦', '◆', '●', '▲', '♥'][index] ?? '✦', members,
        }));
    lineup = shuffled(parties);
    if (teamCount === 0) {
      startLineup();
      return;
    }
    showLineup();
  }

  function startLineup(): void {
    onStart(lineup.map((party, index) => ({
      id: `party-${index}`, name: party.name.trim(), symbol: party.symbol, members: party.members, score: 0,
    })), 'round-robin', language);
  }

  function showLineup(): void {
    const body = shell("Let's go!", 'Aiziet!');
    const ring = document.createElement('ol');
    ring.className = 'lineup-ring';
    const members = lineup.flatMap((party, index) => party.members.map(player => ({ player, index })));
    for (const [position, { player, index }] of members.entries()) {
      const item = document.createElement('li');
      const angle = 2 * Math.PI * position / members.length - Math.PI / 2;
      item.style.left = `${50 + 42 * Math.cos(angle)}%`;
      item.style.top = `${50 + 40 * Math.sin(angle)}%`;
      item.style.backgroundColor = colors[index] ?? colors[0];
      const symbol = document.createElement('span');
      symbol.className = 'avatar';
      symbol.textContent = player.avatar;
      const name = document.createElement('strong');
      name.textContent = `${index + 1}. ${player.name}`;
      item.append(symbol, name);
      ring.append(item);
    }
    const center = document.createElement('div');
    center.className = 'lineup-center';
    const error = document.createElement('p');
    error.className = 'error';
    error.setAttribute('role', 'alert');
    if (teamCount > 0) {
      center.append(text('h2', 'Name your team', 'Nosauciet savu komandu'));
      const names = document.createElement('div');
      names.className = 'team-names';
      for (const [index, party] of lineup.entries()) {
        const group = document.createElement('label');
        group.style.backgroundColor = colors[index] ?? colors[0];
        const number = document.createElement('span');
        number.textContent = `${index + 1}.`;
        const input = document.createElement('input');
        input.value = party.name;
        input.setAttribute('aria-label', `Team name ${index + 1}, komandas nosaukums ${index + 1}`);
        input.addEventListener('input', () => {
          party.name = input.value;
          if (lineup.some(item => !validName(item.name))) error.replaceChildren(nameError());
          else error.replaceChildren();
        });
        group.append(number, input);
        names.append(group);
      }
      center.append(names);
    }
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button("Let's go!", 'Aiziet!', () => {
      if (lineup.some(party => !validName(party.name))) {
        error.replaceChildren(nameError());
        return;
      }
      startLineup();
    }, 'primary'));
    const arena = document.createElement('div');
    arena.className = 'lineup-arena';
    arena.append(ring, center);
    body.append(arena, error, actions);
  }

  showPlayers();
}
