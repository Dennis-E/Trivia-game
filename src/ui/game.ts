import { rankings, transition } from '../game/game.ts';
import type { Action, GameState, LanguagePreference } from '../game/types.ts';
import type { AnswerField, Card, ImageClue, LocalizedText } from '../content/types.ts';
import type { Content } from '../content/validate.ts';
import { bilingual, label, setLanguagePreference } from './text.ts';
import { colors } from './colors.ts';
import { openModal } from './dialog.ts';

const positions = [[1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [3, 3], [3, 2], [3, 1], [2, 1]] as const;

function node<K extends keyof HTMLElementTagNameMap>(tag: K, value = '', className = ''): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.textContent = value;
  element.className = className;
  return element;
}

function text(tag: 'p' | 'h1' | 'h2' | 'strong', en: string, lv: string, className = ''): HTMLElement {
  const element = node(tag, '', className);
  element.append(label(en, lv));
  return element;
}

export interface GameCallbacks {
  onRematch: (game: GameState) => void;
  onNewGame: () => void;
  onChange: (game: GameState, content: Content, language: LanguagePreference) => { en: string; lv: string } | void;
  initialWarning?: { en: string; lv: string };
}

export function showGame(
  root: HTMLElement,
  initial: GameState,
  content: Content,
  callbacks: GameCallbacks,
  initialLanguage: LanguagePreference = 'both',
  announceStart = false,
): void {
  let game = initial;
  let language = initialLanguage;
  let errorMessage = '';
  let feedback: { en: string; lv: string } | null = null;
  let storageWarning: { en: string; lv: string } | null = callbacks.initialWarning ?? null;
  setLanguagePreference(language);
  const cardMap = new Map(content.cards.map(card => [card.id, card]));
  function act(action: Action, revision: number): void {
    try {
      const previous = game;
      const next = transition(game, action, revision);
      game = next;
      errorMessage = '';
      if (action.type === 'judge' || action.type === 'pass') {
        const answering = previous.card && previous.parties.find(party => party.id === previous.card?.current);
        const nextParty = game.card && game.parties.find(party => party.id === game.card?.current);
        const outcome = action.type === 'pass'
          ? 'passed and banked their at-risk points'
          : action.correct ? game.phase === 'summary' ? 'answered correctly and earned a point' : 'answered correctly and earned an at-risk point'
            : 'answered incorrectly and lost their at-risk points';
        const outcomeLv = action.type === 'pass'
          ? 'pasēja un saglabāja riskam pakļautos punktus'
          : action.correct ? game.phase === 'summary' ? 'atbildēja pareizi un nopelnīja punktu'
            : 'atbildēja pareizi un nopelnīja punktu, kas vēl ir riskā'
            : 'atbildēja nepareizi un zaudēja riskam pakļautos punktus';
        const suffix = game.phase === 'summary'
          ? { en: 'The card is complete.', lv: 'Kartīte ir pabeigta.' }
          : nextParty ? { en: `Next turn: ${nextParty.name}.`, lv: `Nākamais gājiens: ${nextParty.name}.` }
            : { en: '', lv: '' };
        feedback = {
          en: `${answering?.name ?? ''} ${outcome}. ${suffix.en}`.trim(),
          lv: `${answering?.name ?? ''} ${outcomeLv}. ${suffix.lv}`.trim(),
        };
      } else if (action.type === 'next-card' && previous.phase === 'summary') {
        const oldRound = Math.floor(previous.choice / previous.parties.length) + 1;
        const newRound = Math.floor(game.choice / game.parties.length) + 1;
        feedback = game.phase === 'finished'
          ? { en: 'All three rounds are complete.', lv: 'Visas trīs kārtas ir pabeigtas.' }
          : newRound !== oldRound
            ? { en: `Round ${oldRound} is complete. Round ${newRound} begins.`, lv: `${oldRound}. kārta pabeigta. Sākas ${newRound}. kārta.` }
            : null;
      } else feedback = null;
      storageWarning = callbacks.onChange(game, content, language) ?? null;
      render();
      const selector = game.phase === 'revealed' ? '.start-overlay .primary' :
        game.phase === 'selected' ? '.game-panel .primary' :
        game.phase === 'finished' ? '.start-overlay .primary' :
        game.phase === 'select' ? '.field-button:not(:disabled)' :
        game.phase === 'wall' ? '.tile' : '.game-panel .primary';
      root.querySelector<HTMLButtonElement>(selector)?.focus();
    } catch (error) {
      errorMessage = error instanceof Error ? error.message : String(error);
      const alert = root.querySelector<HTMLElement>('.start-overlay [role="alert"]') ?? root.querySelector<HTMLElement>('[role="alert"]');
      if (alert) alert.replaceChildren(label(`Could not perform the action: ${errorMessage}`, `Neizdevās izpildīt darbību: ${errorMessage}`));
    }
  }

  function action(en: string, lv: string, event: Action, style = 'secondary'): HTMLButtonElement {
    const element = node('button', '', style);
    element.type = 'button';
    element.append(label(en, lv));
    const revision = game.revision;
    element.addEventListener('click', () => act(event, revision));
    return element;
  }

  function scores(): HTMLElement {
    const list = node('div', '', 'score-list');
    list.setAttribute('aria-label', 'Banked and at-risk scores, drošie un riskam pakļautie punkti');
    for (const [index, party] of game.parties.entries()) {
      const item = node('div', '', 'score-item');
      item.style.backgroundColor = colors[party.color ?? index] ?? colors[0] ?? '#fff';
      item.append(node('span', party.symbol ?? '✦', 'score-avatar'), node('strong', party.name, 'score-name'));
      const values = node('span', '', 'score-values');
      const banked = node('span', '', 'score-banked');
      banked.append(label('Banked', 'Drošie'), node('strong', String(party.score)));
      const atRisk = node('span', '', 'score-risk');
      atRisk.append(label('At risk', 'Riskā'), node('strong', String(game.card?.provisional[party.id] ?? 0)));
      values.append(banked, atRisk);
      item.append(values);
      list.append(item);
    }
    return list;
  }

  function picture(image: ImageClue): HTMLElement {
    const container = node('span', '', 'picture');
    const illustration = node('img');
    illustration.alt = '';
    const description = bilingual(image.description);
    description.classList.add('visually-hidden');
    const status = node('span', '', 'picture-status');
    status.setAttribute('role', 'status');
    status.append(label('Loading image', 'Ielādē attēlu'));
    illustration.addEventListener('load', () => {
      status.hidden = true;
      illustration.hidden = false;
    });
    illustration.addEventListener('error', () => {
      status.replaceChildren(label('Image unavailable', 'Attēls nav pieejams'));
      status.hidden = false;
      illustration.hidden = true;
    });
    illustration.src = `${import.meta.env.BASE_URL}quiz-images/${image.asset}`;
    container.append(illustration, description, status);
    return container;
  }

  function credits(image: ImageClue, beforeAnswer: boolean): HTMLElement {
    const details = node('details', '', 'picture-credits');
    const summary = node('summary');
    summary.append(beforeAnswer
      ? label('Image credits (may reveal the answer)', 'Attēla autori (var atklāt atbildi)')
      : label('Image credits', 'Attēla autori'));
    const provenance = image.provenance;
    const description = node('p', `${provenance.attribution} — ${provenance.creator}; ${provenance.license}; ${provenance.modifications}`);
    const source = node('a');
    source.href = provenance.sourceUrl;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.append(label('Image source ↗', 'Attēla avots ↗'));
    const license = node('a');
    license.href = provenance.licenseUrl;
    license.target = '_blank';
    license.rel = 'noopener noreferrer';
    license.append(label('Licence ↗', 'Licence ↗'));
    details.append(summary, description, source, document.createTextNode(' · '), license);
    return details;
  }

  function previewPicture(field: AnswerField, trigger: HTMLButtonElement): void {
    if (!field.image) throw new Error('Image clue is missing.');
    const modal = openModal(root, { label: 'Picture clue, attēla norāde', trigger, dismissible: true, className: 'picture-overlay' });
    modal.dialog.classList.add('picture-dialog');
    const close = node('button', '', 'primary');
    close.type = 'button';
    close.append(label('Close', 'Aizvērt'));
    close.addEventListener('click', modal.close);
    modal.dialog.append(picture(field.image), bilingual(field.hint), credits(field.image, true), close);
    modal.focus();
  }

  function answerInfo(field: AnswerField): HTMLElement {
    const info = node('div', '', 'answer-info');
    info.append(text('strong', 'Answer', 'Atbilde'), bilingual(field.solution));
    for (const variant of field.variants) info.append(bilingual(variant));
    if (field.fact) info.append(bilingual(field.fact));
    for (const source of field.sources) {
      const link = node('a');
      link.append(label('Source ↗', 'Avots ↗'));
      link.href = source;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      info.append(link);
    }
    if (field.image) info.append(credits(field.image, false));
    return info;
  }

  function reviewAnswer(field: AnswerField, trigger: HTMLButtonElement): void {
    const modal = openModal(root, { label: 'Review answer, apskatīt atbildi', trigger, dismissible: true });
    if (field.image) modal.dialog.append(picture(field.image));
    modal.dialog.append(bilingual(field.hint), answerInfo(field));
    const close = node('button', '', 'primary');
    close.type = 'button';
    close.append(label('Close', 'Aizvērt'));
    close.addEventListener('click', modal.close);
    modal.dialog.append(close);
    modal.focus();
  }

  function wall(container: HTMLElement): void {
    const chooser = game.parties[game.choice % game.parties.length];
    if (!chooser) throw new Error('Choosing party not found.');
    const round = Math.floor(game.choice / game.parties.length) + 1;
    container.append(text('p', `Round ${round} of 3`, `Kārta ${round} no 3`, 'step'));
    const turn = text('p', 'Choosing', 'Izvēlas', 'turn-banner');
    turn.style.backgroundColor = colors[chooser.color ?? game.choice % game.parties.length] ?? colors[0] ?? '#fff';
    turn.append(node('strong', `${chooser.symbol ?? '✦'} ${chooser.name}`));
    container.append(turn);
    const scroll = node('div', '', 'board-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('aria-label', 'Category board, kategoriju laukums');
    const grid = node('div', '', 'board');
    const corner = node('div', '', 'board-heading');
    corner.append(label('Level', 'Līmenis'));
    grid.append(corner);
    for (const category of content.categories) {
      const header = node('div', '', 'board-heading');
      header.append(bilingual(category.name));
      grid.append(header);
    }
    for (const [levelIndex, difficulty] of content.difficulties.entries()) {
      const level = node('div', '', 'level-heading');
      level.append(bilingual(difficulty.name));
      grid.append(level);
      for (const category of content.categories) {
        const card = content.cards.find(item => item.categoryId === category.id && item.difficultyId === difficulty.id);
        if (!card) throw new Error('Card position is missing.');
        const stars = '★'.repeat(levelIndex + 1) + '☆'.repeat(4 - levelIndex);
        const description = node('span', '', 'tile-description');
        description.append(bilingual(category.name), bilingual(difficulty.name));
        if (game.usedCards.includes(card.id)) {
          const used = node('div', '', 'tile-used');
          used.append(node('span', `${stars} ✓`, 'tile-stars'), description);
          used.setAttribute('aria-label', `${category.name.en}, ${difficulty.name.en}, played; ${category.name.lv}, ${difficulty.name.lv}, izspēlēts`);
          grid.append(used);
        } else {
          const tile = action('Choose', 'Izvēlēties', { type: 'choose-card', cardId: card.id, fields: card.fields.map(field => field.id) }, 'tile');
          tile.replaceChildren(node('span', stars, 'tile-stars'), description);
          tile.setAttribute('aria-label', `${category.name.en}, ${difficulty.name.en}; ${category.name.lv}, ${difficulty.name.lv}`);
          grid.append(tile);
        }
      }
    }
    scroll.append(grid);
    container.append(scroll);
  }

  function activeCard(container: HTMLElement, card: Card): void {
    const state = game.card;
    if (!state) throw new Error('Card state is missing.');
    const current = game.parties.find(party => party.id === state.current);
    if (!current) throw new Error('Current party is missing.');
    const category = content.categories.find(item => item.id === card.categoryId);
    const difficulty = content.difficulties.find(item => item.id === card.difficultyId);
    if (!category || !difficulty) throw new Error('Card label is missing.');
    const heading = node('div', '', 'card-heading');
    heading.append(bilingual(category.name), bilingual(difficulty.name));
    container.append(heading);
    if (game.phase === 'summary') container.append(text('p', 'Card complete', 'Kartīte izspēlēta', 'turn-banner'));
    else {
      const turn = text('p', 'Answering', 'Atbild', 'turn-banner');
      turn.style.backgroundColor = colors[current.color ?? game.parties.indexOf(current)] ?? colors[0] ?? '#fff';
      turn.append(node('strong', ` ${current.symbol ?? '✦'} ${current.name}`));
      container.append(turn);
    }
    const controls = node('div', '', 'card-controls');
    if (game.phase === 'select') controls.append(action('Pass and bank', 'Pasēt un saglabāt punktus', { type: 'pass' }));
    else if (game.phase === 'selected') {
      controls.append(text('p', 'Agree on your answer and say it aloud before revealing.', 'Vienojieties par atbildi un pasakiet to skaļi, pirms atklājat.', 'answer-instruction'));
      controls.append(action('Reveal answer', 'Atklāt atbildi', { type: 'reveal-answer' }, 'primary'));
      controls.append(action('Choose a different clue', 'Izvēlēties citu norādi', { type: 'return-to-selection' }));
    }
    else if (game.phase === 'summary') controls.append(action('Continue', 'Turpināt', { type: 'next-card' }, 'primary'));
    if (game.phase === 'select') {
      const passNote = text('p', 'Pass banks your current at-risk points and ends your turn on this card.', 'Pasējot, riskam pakļautie punkti tiek saglabāti un jūsu kārta šajā kartītē beidzas.', 'action-explanation');
      controls.append(passNote);
    }
    container.append(controls);
    const scroll = node('div', '', 'ring-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('aria-label', 'Question ring, jautājumu aplis');
    const ring = node('div', '', 'answer-ring');
    const prompt = node('h1', '', 'card-prompt');
    prompt.append(bilingual(card.prompt));
    ring.append(prompt);
    for (const [index, field] of card.fields.entries()) {
      const pos = positions[index];
      if (!pos) throw new Error('Card position missing.');
      const result = state.results[field.id];
      const item = result
        ? node('button', '', 'answer-cell revealed')
        : node('div', '', `answer-cell${state.selectedField === field.id ? ' selected' : ''}`);
      item.style.gridRow = String(pos[0]);
      item.style.gridColumn = String(pos[1]);
      if (result) {
        if (!(item instanceof HTMLButtonElement)) throw new Error('Answer control is missing.');
        item.type = 'button';
        item.addEventListener('click', () => reviewAnswer(field, item));
        const ownerIndex = result.outcome === 'correct' ? game.parties.findIndex(party => party.id === result.partyId) : -1;
        if (ownerIndex >= 0) {
          const owner = game.parties[ownerIndex];
          if (!owner) throw new Error('Answer owner missing.');
          item.style.backgroundColor = colors[owner.color ?? ownerIndex] ?? colors[0] ?? '#fff';
          item.append(node('strong', `${ownerIndex + 1}. ${owner.symbol ?? '✦'}`));
        } else {
          item.append(text('strong', result.outcome === 'incorrect' ? 'Incorrect' : 'Previous answer',
            result.outcome === 'incorrect' ? 'Nepareizi' : 'Iepriekšējā atbilde'));
        }
        item.append(bilingual(field.hint), bilingual(field.solution));
        const ownerName = ownerIndex >= 0 ? `${ownerIndex + 1}. ${game.parties[ownerIndex]?.name ?? ''}` : '';
        const visibleText = Array.from(item.querySelectorAll('[lang]'), element => element.textContent).join('; ');
        item.setAttribute('aria-label', `Review answer, apskatīt atbildi: ${ownerName}; ${visibleText}`);
      } else {
        const tile = action('', '', { type: 'select-field', fieldId: field.id, kind: card.type }, 'field-button');
        tile.replaceChildren(bilingual(field.hint));
        tile.disabled = game.phase !== 'select';
        if (field.image) {
          item.classList.add('picture-field');
          const preview = node('button', '', 'picture-preview');
          preview.type = 'button';
          preview.append(picture(field.image), label('View / Credits', 'Skatīt / Autori'));
          preview.addEventListener('click', () => previewPicture(field, preview));
          item.append(preview);
        }
        item.append(tile);
      }
      ring.append(item);
    }
    scroll.append(ring);
    container.append(scroll);
  }

  function overlay(title: string, lv: string, dismissible = false, trigger?: HTMLElement | null): ReturnType<typeof openModal> {
    const options = { label: `${title}, ${lv}`, dismissible, ...(trigger === undefined ? {} : { trigger }) };
    return openModal(root, options);
  }

  function languageControl(): HTMLElement {
    const wrapper = node('label', '', 'language-choice');
    wrapper.append(label('Language', 'Valoda'));
    const select = node('select');
    select.setAttribute('aria-label', 'Language, valoda');
    for (const [value, name] of [
      ['en', 'English / Angļu'],
      ['lv', 'Latvian / Latviešu'],
      ['both', 'Both / Abas'],
    ] as const) {
      const option = node('option', name);
      option.value = value;
      select.append(option);
    }
    select.value = language;
    select.addEventListener('change', () => {
      language = select.value as LanguagePreference;
      setLanguagePreference(language);
      storageWarning = callbacks.onChange(game, content, language) ?? null;
      const notice = root.querySelector<HTMLElement>('.storage-warning');
      notice?.replaceChildren(storageWarning ? label(storageWarning.en, storageWarning.lv) : document.createTextNode(''));
    });
    wrapper.append(select);
    return wrapper;
  }

  function newGameAction(trigger: HTMLButtonElement): void {
    const modal = overlay('Start a new game', 'Sākt jaunu spēli', true, trigger);
    modal.dialog.append(text('h2', 'Discard this game?', 'Vai atmest šo spēli?'));
    modal.dialog.append(text('p', 'Your current progress will be replaced only after you confirm.', 'Pašreizējais progress tiks aizstāts tikai pēc apstiprinājuma.'));
    const actions = node('div', '', 'actions');
    const cancel = node('button', '', 'secondary');
    cancel.type = 'button';
    cancel.append(label('Keep playing', 'Turpināt spēli'));
    cancel.addEventListener('click', modal.close);
    const confirm = node('button', '', 'primary');
    confirm.type = 'button';
    confirm.append(label('Discard and start new game', 'Atmest un sākt jaunu spēli'));
    confirm.addEventListener('click', () => {
      modal.close();
      callbacks.onNewGame();
    });
    actions.append(cancel, confirm);
    modal.dialog.append(actions);
    modal.focus();
  }

  function render(): void {
    root.replaceChildren();
    const header = node('header', '', 'game-header');
    const brand = node('h1', '');
    brand.append(label('Trivia Party', 'Viktorīnas ballīte'));
    header.append(brand, languageControl());
    const newGame = node('button', '', 'secondary new-game');
    newGame.type = 'button';
    newGame.append(label('New game', 'Jauna spēle'));
    newGame.addEventListener('click', () => newGameAction(newGame));
    if (game.phase !== 'finished') header.append(newGame);
    header.append(scores());
    const panel = node('section', '', 'panel game-panel');
    const alert = node('p', '', 'error');
    alert.setAttribute('role', 'alert');
    if (errorMessage) alert.append(label(errorMessage, errorMessage));
    panel.append(alert);
    const storage = node('p', '', 'storage-warning');
    storage.setAttribute('role', 'status');
    if (storageWarning) storage.append(label(storageWarning.en, storageWarning.lv));
    panel.append(storage);
    if (game.phase === 'wall') wall(panel);
    else if (game.phase === 'finished') {
      panel.append(text('h1', 'Game over', 'Spēle galā'));
    } else {
      const card = game.card && cardMap.get(game.card.cardId);
      if (!card) throw new Error('Current card is unavailable.');
      activeCard(panel, card);
    }
    root.append(header, panel);
    if (feedback) {
      const status = node('p', '', 'feedback');
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      status.append(label(feedback.en, feedback.lv));
      root.append(status);
    }
    if (game.phase === 'revealed') {
      const card = game.card && cardMap.get(game.card.cardId);
      const selected = card?.fields.find(field => field.id === game.card?.selectedField);
      if (!selected) throw new Error('Selected answer is unavailable.');
      const modal = overlay('Answer', 'Atbilde', false);
      const alert = node('p', '', 'error');
      alert.setAttribute('role', 'alert');
      const actions = node('div', '', 'actions');
      actions.append(action('Correct', 'Pareizi', { type: 'judge', correct: true }, 'primary'));
      actions.append(action('Wrong', 'Nepareizi', { type: 'judge', correct: false }));
      modal.dialog.append(text('p', 'The group judges spoken answers: Correct adds one point at risk; Wrong loses this party’s at-risk points and ends its turn on this card.', 'Grupa vērtē mutiskās atbildes: “Pareizi” pievieno riskam pakļautu punktu; “Nepareizi” atņem šīs komandas riskam pakļautos punktus un beidz tās kārtu.', 'action-explanation'));
      if (selected.image) modal.dialog.append(picture(selected.image));
      modal.dialog.append(bilingual(selected.hint), answerInfo(selected), alert, actions);
      modal.dialog.append(action('Return to clue board without scoring', 'Atgriezties pie norāžu laukuma bez punktiem', { type: 'return-to-selection' }));
      modal.focus();
    } else if (game.phase === 'finished') {
      const modal = overlay('Game over', 'Spēle galā', false);
      modal.dialog.classList.add('result-dialog');
      modal.dialog.append(text('h1', 'Game over', 'Spēle galā'));
      const places = node('div', '', 'podium');
      const ranked = rankings(game.parties).filter(item => item.rank <= 3).sort((a, b) => a.rank - b.rank);
      for (const { party, rank } of ranked) {
        const place = node('div', '', rank === 1 ? 'podium-place winner' : 'podium-place');
        place.style.backgroundColor = colors[party.color ?? 0] ?? '#fff';
        place.append(node('strong', `${rank}. ${party.symbol ?? '✦'} ${party.name}`), node('span', String(party.score)));
        places.append(place);
      }
      const rematch = node('button', '', 'primary');
      rematch.type = 'button';
      rematch.append(label('Rematch', 'Atkārtota spēle'));
      rematch.addEventListener('click', () => callbacks.onRematch(game));
      modal.dialog.append(places, rematch);
      modal.focus();
    }
  }
  render();
  if (announceStart) {
    const starter = game.parties[game.choice % game.parties.length];
    if (!starter) throw new Error('Starting party not found.');
    const modal = overlay('Starting player', 'Sāk pirmais', true, root.querySelector<HTMLElement>('.tile'));
    modal.dialog.append(text('h2', 'Starting player', 'Sāk pirmais'));
    modal.dialog.append(node('strong', `${starter.symbol ?? '✦'} ${starter.name}`));
    const confirm = node('button', '', 'primary');
    confirm.type = 'button';
    confirm.append(label("Let's go!", 'Aiziet!'));
    confirm.addEventListener('click', modal.close);
    modal.dialog.append(confirm);
    modal.focus();
  }
}
