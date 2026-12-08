import './style.css';
import { alternativeCards, content } from './content/catalog.ts';
import { validateContent } from './content/validate.ts';
import { resolveWall, selectWall, validateAlternatives } from './content/wall.ts';
import { createGame } from './game/game.ts';
import { loadGame, saveGame } from './game/storage.ts';
import type { GameState, Mode, Party } from './game/types.ts';
import type { Player } from './game/setup.ts';
import { showGame } from './ui/game.ts';
import { showSetup } from './ui/setup.ts';
import { label } from './ui/text.ts';

const app = document.querySelector<HTMLElement>('#app');
if (!app) throw new Error('Quizrunde application root not found.');
const root: HTMLElement = app;

function message(en: string, lv: string): void {
  const alert = document.createElement('p');
  alert.className = 'error';
  alert.setAttribute('role', 'alert');
  alert.append(label(en, lv));
  root.append(alert);
}

function start(parties: Party[], mode: Mode): void {
  try {
    const cards = selectWall(content, alternativeCards);
    const game = createGame(parties, cards.map(card => card.id), mode);
    saveGame(localStorage, game);
    showGame(root, game, { ...content, cards }, rematch);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    message(`Game could not be started or saved: ${detail}`, `Spēli neizdevās sākt vai saglabāt: ${detail}`);
  }
}

function rematch(game: GameState): void {
  const group = game.parties.flatMap(party => party.members ?? []);
  if (group.length < 2) {
    message('Player details are missing; a rematch cannot be prepared.', 'Trūkst spēlētāju datu; atkārtotu spēli nevar sagatavot.');
    return;
  }
  setup(group);
}

function setup(group?: Player[]): void {
  showSetup(root, start, group);
}

function compatible(game: GameState): boolean {
  const cards = resolveWall(content, alternativeCards, game.cardIds);
  if (!cards) return false;
  if (!game.card) return true;
  const card = cards.find(item => item.id === game.card?.cardId);
  if (!card || card.fields.some((field, index) => game.card?.fields[index] !== field.id)) return false;
  return true;
}

function bootstrap(): void {
  const errors = [...validateContent(content), ...validateAlternatives(content, alternativeCards)];
  if (errors.length) {
    root.replaceChildren();
    message(`Content validation failed: ${errors.join('; ')}`, `Satura pārbaude neizdevās: ${errors.join('; ')}`);
    return;
  }
  let saved: GameState | null;
  try {
    saved = loadGame(localStorage);
    if (saved && !compatible(saved)) throw new Error('Saved game does not match the current cards.');
  } catch (error) {
    root.replaceChildren();
    const detail = error instanceof Error ? error.message : String(error);
    message(`Saved game could not be read: ${detail}`, `Saglabāto spēli neizdevās nolasīt: ${detail}`);
    const startNew = document.createElement('button');
    startNew.type = 'button';
    startNew.className = 'secondary';
    startNew.append(label('Set up a new game', 'Izveidot jaunu spēli'));
    startNew.addEventListener('click', () => setup());
    root.append(startNew);
    return;
  }
  if (!saved) {
    setup();
    return;
  }
  root.replaceChildren();
  const panel = document.createElement('section');
  panel.className = 'panel';
  const title = document.createElement('h1');
  title.textContent = 'Best game ever';
  const resume = document.createElement('button');
  resume.type = 'button';
  resume.className = 'primary';
  resume.append(label('Continue game', 'Turpināt spēli'));
  resume.addEventListener('click', () => {
    const cards = resolveWall(content, alternativeCards, saved.cardIds);
    if (!cards) {
      message('Saved cards are unavailable.', 'Saglabātās kartītes nav pieejamas.');
      return;
    }
    try {
      saveGame(localStorage, saved);
      showGame(root, saved, { ...content, cards }, rematch);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      message(`Could not save the game: ${detail}`, `Spēli neizdevās saglabāt: ${detail}`);
    }
  });
  const fresh = document.createElement('button');
  fresh.type = 'button';
  fresh.className = 'secondary';
  fresh.append(label('Set up a new game', 'Izveidot jaunu spēli'));
  fresh.addEventListener('click', () => setup());
  const warning = document.createElement('p');
  warning.append(label('Starting a new game replaces the saved game.', 'Sākot jaunu spēli, saglabātā spēle tiks aizstāta.'));
  panel.append(title, warning, resume, document.createTextNode(' '), fresh);
  root.append(panel);
}

bootstrap();
