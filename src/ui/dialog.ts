export interface ModalOptions {
  label: string;
  trigger?: HTMLElement | null;
  dismissible?: boolean;
  className?: string;
}

export interface Modal {
  overlay: HTMLElement;
  dialog: HTMLElement;
  close: () => void;
  focus: () => void;
}

export function openModal(root: HTMLElement, options: ModalOptions): Modal {
  const background = Array.from(root.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
  const inertStates = background.map(child => child.inert);
  background.forEach(child => { child.inert = true; });

  const overlay = document.createElement('div');
  overlay.className = `start-overlay${options.className ? ` ${options.className}` : ''}`;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', options.label);
  const dialog = document.createElement('div');
  dialog.className = 'start-dialog';
  dialog.tabIndex = -1;
  overlay.append(dialog);
  root.append(overlay);

  let closed = false;
  function focusable(): HTMLElement[] {
    return Array.from(overlay.querySelectorAll<HTMLElement>(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary, [tabindex]:not([tabindex="-1"])',
    )).filter(element => !element.hidden && element.getAttribute('aria-hidden') !== 'true');
  }
  function close(): void {
    if (closed) return;
    closed = true;
    overlay.removeEventListener('keydown', onKeyDown);
    overlay.removeEventListener('click', onBackdrop);
    background.forEach((child, index) => { child.inert = inertStates[index] ?? false; });
    overlay.remove();
    if (options.trigger?.isConnected) options.trigger.focus();
    else root.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]')?.focus();
  }
  function onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (options.dismissible) close();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusable();
    const first = items[0];
    const last = items.at(-1);
    if (!first || !last) {
      event.preventDefault();
      dialog.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
  function onBackdrop(event: MouseEvent): void {
    if (event.target === overlay && options.dismissible) close();
  }
  overlay.addEventListener('keydown', onKeyDown);
  overlay.addEventListener('click', onBackdrop);

  return {
    overlay,
    dialog,
    close,
    focus: () => (focusable()[0] ?? dialog).focus(),
  };
}
