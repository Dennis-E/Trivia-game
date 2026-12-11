import './style.css';
import bank from './content/bank.json' with { type: 'json' };
import type { QuestionCatalog } from './content/types.ts';
import { validateCatalog } from './content/validate.ts';
import { selectCatalogWall } from './content/wall.ts';
import { createGame } from './game/game.ts';
import { clearSession, loadSession, saveSession } from './game/storage.ts';
import type { GameState, LanguagePreference, Mode, Party } from './game/types.ts';
import type { Player } from './game/setup.ts';
import { showGame } from './ui/game.ts';
import { showSetup } from './ui/setup.ts';
import { label, setLanguagePreference } from './ui/text.ts';
import { createArena } from './ui/arena.ts';
import type { Content } from './content/validate.ts';

const app = document.querySelector<HTMLElement>('#app');
if (!app) throw new Error('Quizrunde application root not found.');
const root: HTMLElement = createArena(app);
const catalog = bank as QuestionCatalog;
let language: LanguagePreference = 'both';

function message(en: string, lv: string): void {
  const alert = document.createElement('p');
  alert.className = 'error';
  alert.setAttribute('role', 'alert');
  alert.append(label(en, lv));
  root.append(alert);
}

function saveNotice(error: unknown): { en: string; lv: string } {
  const detail = error instanceof Error ? error.message : String(error);
  return {
    en: `Refresh recovery is unavailable because the game could not be saved: ${detail}`,
    lv: `Spēles atjaunošana pēc pārlādes nav pieejama, jo spēli neizdevās saglabāt: ${detail}`,
  };
}

function persist(game: GameState, content: Content, selectedLanguage: LanguagePreference): { en: string; lv: string } | undefined {
  language = selectedLanguage;
  try {
    saveSession(window.sessionStorage, { game, content, language: selectedLanguage });
    return undefined;
  } catch (error) {
    return saveNotice(error);
  }
}

function start(parties: Party[], mode: Mode, selectedLanguage: LanguagePreference): void {
  try {
    language = selectedLanguage;
    setLanguagePreference(language);
    const selected = selectCatalogWall(catalog);
    const game = createGame(parties, selected.cards.map(card => card.id), mode);
    const initialWarning = persist(game, selected, language);
    showGame(root, game, selected, {
      onRematch: rematch,
      onNewGame: newGame,
      onChange: persist,
      ...(initialWarning ? { initialWarning } : {}),
    }, language, true);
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
  showSetup(root, start, group, language, selectedLanguage => {
    language = selectedLanguage;
    setLanguagePreference(language);
  });
}

function newGame(): void {
  try {
    clearSession(window.sessionStorage);
    setup();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    message(`The saved game could not be cleared (${detail}); your current game is unchanged.`, `Neizdevās notīrīt saglabāto spēli (${detail}); pašreizējā spēle nav mainīta.`);
  }
}

function recovery(error: unknown): void {
  const detail = error instanceof Error ? error.message : String(error);
  root.replaceChildren();
  const panel = document.createElement('section');
  panel.className = 'panel recovery-panel';
  const heading = document.createElement('h1');
  heading.append(label('Saved game could not be restored', 'Saglabāto spēli neizdevās atjaunot'));
  const alert = document.createElement('p');
  alert.className = 'error';
  alert.setAttribute('role', 'alert');
  alert.append(label(`The saved session is invalid or unavailable: ${detail}`, `Saglabātā sesija nav derīga vai pieejama: ${detail}`));
  const explanation = document.createElement('p');
  explanation.append(label(
    'Your saved data has not been deleted. You can start a new game; the old session will only be replaced when a new game is successfully started.',
    'Saglabātie dati nav izdzēsti. Varat sākt jaunu spēli; vecā sesija tiks aizstāta tikai tad, kad jaunā spēle būs veiksmīgi sākta.',
  ));
  const begin = document.createElement('button');
  begin.type = 'button';
  begin.className = 'primary';
  begin.append(label('Start a new game', 'Sākt jaunu spēli'));
  begin.addEventListener('click', () => setup());
  panel.append(heading, alert, explanation, begin);
  root.append(panel);
}

function bootstrap(): void {
  const errors = validateCatalog(catalog);
  if (errors.length) {
    root.replaceChildren();
    message(`Content validation failed: ${errors.join('; ')}`, `Satura pārbaude neizdevās: ${errors.join('; ')}`);
    return;
  }
  try {
    const session = loadSession(window.sessionStorage);
    if (session) {
      language = session.language;
      setLanguagePreference(language);
      showGame(root, session.game, session.content, {
        onRematch: rematch,
        onNewGame: newGame,
        onChange: persist,
      }, language);
      return;
    }
    setup();
  } catch (error) {
    recovery(error);
  }
}

bootstrap();
