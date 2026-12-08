import { changeAvatar, makeTeams, shuffled, validTeamCounts } from '../game/setup.ts';
import type { Player } from '../game/setup.ts';
import type { Mode, Party } from '../game/types.ts';
import { label } from './text.ts';

const avatars = ['🦊', '🐻', '🐼', '🐨', '🐯', '🐸', '🐙', '🦉', '🐳', '🦋'] as const;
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

export function showSetup(root: HTMLElement, onStart: (parties: Party[], mode: Mode) => void, group?: Player[]): void {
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
    brand.textContent = 'Best game ever';
    header.append(brand, text('p', en, lv, 'subtitle'));
    const body = document.createElement('section');
    body.className = 'panel';
    root.append(header, body);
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

  function showPlayers(focusId?: string, focusChange = false): void {
    const body = shell('Gather your players', 'Sapulcējiet spēlētājus');
    const heading = document.createElement('div');
    heading.className = 'player-heading';
    heading.append(document.createElement('span'), label('Name', 'Vārds'), label('Avatar', 'Tēls'));
    const list = document.createElement('div');
    list.className = 'players';
    const error = document.createElement('p');
    error.className = 'error';
    error.setAttribute('role', 'alert');
    players.forEach((player, index) => {
      const row = document.createElement('div');
      row.className = 'player-row';
      const number = document.createElement('strong');
      number.textContent = `${index + 1}.`;
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 40;
      input.value = player.name;
      input.autocomplete = 'off';
      input.setAttribute('aria-label', `Name ${index + 1}, vārds ${index + 1}`);
      input.addEventListener('input', () => { player.name = input.value; });
      input.addEventListener('keydown', event => {
        if (event.key !== 'Tab' || event.shiftKey || !player.name.trim()) return;
        const lastFilled = players.findLastIndex(item => item.name.trim());
        if (index !== lastFilled) return;
        const next = players.slice(index + 1).find(item => !item.name.trim()) ?? addPlayer();
        if (next) {
          event.preventDefault();
          showPlayers(next.id);
        }
      });
      const avatar = document.createElement('div');
      avatar.className = 'avatar-picker';
      const picture = document.createElement('span');
      picture.className = 'avatar';
      picture.textContent = player.avatar;
      const change = button('Change', 'Mainīt', () => {
        player.avatar = changeAvatar(player.avatar, players.filter(item => item.id !== player.id).map(item => item.avatar), avatars);
        showPlayers(player.id, true);
      });
      change.setAttribute('aria-label', `Change avatar for player ${index + 1}, mainīt tēlu spēlētājam ${index + 1}`);
      change.disabled = avatars.every(item => item === player.avatar || players.some(other => other.id !== player.id && other.avatar === item));
      avatar.append(picture, change);
      row.append(number, input, avatar);
      list.append(row);
      if (focusId === player.id) requestAnimationFrame(() => (focusChange ? change : input).focus());
    });
    const add = button('Add player', 'Pievienot spēlētāju', () => {
      const added = addPlayer();
      if (added) showPlayers(added.id);
    });
    add.disabled = players.length >= 10;
    const next = button('Continue', 'Turpināt', () => {
      const filled = players.filter(player => player.name.trim()).map(player => ({ ...player, name: player.name.trim() }));
      if (filled.length < 2) {
        error.replaceChildren(label('Enter at least two names.', 'Ierakstiet vismaz divus vārdus.'));
        return;
      }
      players = filled;
      showSettings();
    }, 'primary');
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(add, next);
    body.append(heading, list, error, actions);
  }

  function showSettings(): void {
    const body = shell('Choose how to play', 'Izvēlieties spēles veidu');
    const choices = document.createElement('fieldset');
    choices.className = 'competition';
    const legend = document.createElement('legend');
    legend.append(label('Competition', 'Sacensību veids'));
    choices.append(legend);
    const counts = [0, ...validTeamCounts(players.length)];
    if (!counts.includes(teamCount)) teamCount = 0;
    for (const count of counts) {
      const option = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'competition';
      radio.value = String(count);
      radio.checked = count === teamCount;
      radio.addEventListener('change', () => { teamCount = count; });
      option.append(radio, count === 0
        ? label('Everyone for themselves', 'Katrs par sevi')
        : label(`${count} teams`, `${count} komandas`));
      choices.append(option);
    }
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Players', 'Spēlētāji', showPlayers));
    actions.append(button('Make lineup', 'Izveidot sastāvu', makeLineup, 'primary'));
    body.append(choices, text('p', 'Correct answers earn points. Pass to keep them; a wrong answer loses points on this card.',
      'Pareizas atbildes dod punktus. Pasējiet, lai tos saglabātu; nepareiza atbilde dzēš šīs kartes punktus.', 'instructions'), actions);
  }

  function makeLineup(): void {
    const parties = teamCount === 0
      ? players.map(player => ({ name: player.name, symbol: player.avatar, members: [player] }))
      : makeTeams(players, teamCount).map((members, index) => ({
          name: `Team ${index + 1}`, symbol: ['✦', '◆', '●', '▲', '♥'][index] ?? '✦', members,
        }));
    lineup = shuffled(parties);
    showLineup();
  }

  function showLineup(): void {
    const body = shell("Let's go!", 'Aiziet!');
    const scroll = document.createElement('div');
    scroll.className = 'lineup-scroll';
    scroll.tabIndex = 0;
    scroll.setAttribute('aria-label', 'Lineup, sastāvs');
    const ring = document.createElement('ol');
    ring.className = 'lineup-ring';
    for (const [index, party] of lineup.entries()) {
      const item = document.createElement('li');
      const angle = 2 * Math.PI * index / lineup.length - Math.PI / 2;
      item.style.left = `${50 + 40 * Math.cos(angle)}%`;
      item.style.top = `${50 + 40 * Math.sin(angle)}%`;
      const symbol = document.createElement('span');
      symbol.className = 'avatar';
      symbol.textContent = party.symbol;
      item.append(symbol);
      if (teamCount > 0) {
        const input = document.createElement('input');
        input.value = party.name;
        input.maxLength = 40;
        input.setAttribute('aria-label', `Team name ${index + 1}, komandas nosaukums ${index + 1}`);
        input.addEventListener('input', () => { party.name = input.value; });
        item.append(input);
      } else {
        const name = document.createElement('strong');
        name.textContent = party.name;
        item.append(name);
      }
      if (teamCount > 0) {
        const members = document.createElement('span');
        members.textContent = party.members.map(player => `${player.avatar} ${player.name}`).join(' · ');
        item.append(members);
      }
      ring.append(item);
    }
    scroll.append(ring);
    const error = document.createElement('p');
    error.className = 'error';
    error.setAttribute('role', 'alert');
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Settings', 'Iestatījumi', showSettings));
    if (teamCount > 0) actions.append(button('Shuffle teams', 'Pārlozēt komandas', makeLineup));
    actions.append(button("Let's go!", 'Aiziet!', () => {
      if (lineup.some(party => !party.name.trim())) {
        error.replaceChildren(label('Enter every team name.', 'Ierakstiet visu komandu nosaukumus.'));
        return;
      }
      onStart(lineup.map((party, index) => ({
        id: `party-${index}`, name: party.name.trim(), symbol: party.symbol, members: party.members, score: 0,
      })), 'round-robin');
    }, 'primary'));
    body.append(scroll, error, actions);
  }

  showPlayers();
}
