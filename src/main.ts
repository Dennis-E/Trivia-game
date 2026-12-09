import './style.css';
import bank from './content/bank.json' with { type: 'json' };
import type { QuestionCatalog } from './content/types.ts';
import { validateCatalog } from './content/validate.ts';
import { selectCatalogWall } from './content/wall.ts';
import { createGame } from './game/game.ts';
import type { GameState, Mode, Party } from './game/types.ts';
import type { Player } from './game/setup.ts';
import { showGame } from './ui/game.ts';
import { showSetup } from './ui/setup.ts';
import { label } from './ui/text.ts';
import { createArena } from './ui/arena.ts';

const app = document.querySelector<HTMLElement>('#app');
if (!app) throw new Error('Quizrunde application root not found.');
const root: HTMLElement = createArena(app);
const catalog = bank as QuestionCatalog;

function message(en: string, lv: string): void {
  const alert = document.createElement('p');
  alert.className = 'error';
  alert.setAttribute('role', 'alert');
  alert.append(label(en, lv));
  root.append(alert);
}

function start(parties: Party[], mode: Mode): void {
  try {
    const selected = selectCatalogWall(catalog);
    const game = createGame(parties, selected.cards.map(card => card.id), mode);
    showGame(root, game, selected, rematch, true);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    message(`Game could not be started: ${detail}`, `Spēli neizdevās sākt: ${detail}`);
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

function bootstrap(): void {
  const errors = validateCatalog(catalog);
  if (errors.length) {
    root.replaceChildren();
    message(`Content validation failed: ${errors.join('; ')}`, `Satura pārbaude neizdevās: ${errors.join('; ')}`);
    return;
  }
  setup();
}

bootstrap();
