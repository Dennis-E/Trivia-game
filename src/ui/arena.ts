import { label } from './text.ts';

export function createArena(root: HTMLElement): HTMLElement {
  const arena = document.createElement('section');
  arena.className = 'arena';
  const fullscreen = document.createElement('button');
  fullscreen.type = 'button';
  fullscreen.className = 'fullscreen-icon';
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  icon.append(outline);
  fullscreen.append(icon);
  const alert = document.createElement('p');
  alert.className = 'arena-error';
  alert.setAttribute('role', 'alert');
  const content = document.createElement('div');
  content.className = 'arena-content';

  function updateFullscreen(): void {
    const active = Boolean(document.fullscreenElement);
    outline.setAttribute('d', active
      ? 'M4 9h5V4 M20 9h-5V4 M4 15h5v5 M20 15h-5v5'
      : 'M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5');
    fullscreen.setAttribute('aria-label', active ? 'Exit fullscreen, iziet no pilnekrāna' : 'Fullscreen, pilnekrāns');
    fullscreen.setAttribute('aria-pressed', String(active));
  }
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else throw new Error('Fullscreen is not supported.');
      alert.replaceChildren();
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      alert.replaceChildren(label(`Fullscreen unavailable: ${detail}`, `Pilnekrāns nav pieejams: ${detail}`));
    }
  });
  document.addEventListener('fullscreenchange', updateFullscreen);
  arena.append(fullscreen, alert, content);
  root.replaceChildren(arena);
  updateFullscreen();
  return content;
}
