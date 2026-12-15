const TEXT_FIELDS =
  'textarea, input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="date"])';
const MIN_KEYBOARD_HEIGHT = 120;

function findScroller(element: Element): Element | null {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (parent === document.body) return null;
    if (
      parent.scrollHeight > parent.clientHeight &&
      /auto|scroll/.test(getComputedStyle(parent).overflowY)
    ) {
      return parent;
    }
  }
  return null;
}

/**
 * Keeps the field in use visible above the keyboard of a phone or tablet.
 * Browsers draw the keyboard over the page, so its height is also shared with
 * the styles of the dialogs as --keyboard-height.
 */
export function watchKeyboard(): void {
  const viewport = window.visualViewport;
  if (!viewport) return;
  let keyboardHeight = 0;

  const activeField = () =>
    document.activeElement?.matches(TEXT_FIELDS) ? document.activeElement : null;

  const reveal = () => {
    const field = activeField();
    if (!field || keyboardHeight === 0) return;
    const box = field.getBoundingClientRect();
    const top = viewport.offsetTop;
    // The margins leave room for the page header and the label of the field.
    if (box.top >= top + 100 && box.bottom <= top + viewport.height - 24) return;
    const distance = box.top + box.height / 2 - (top + viewport.height / 2);
    (findScroller(field) ?? window).scrollBy({ top: distance, behavior: 'instant' });
  };

  const measure = () => {
    const isZoomed = Math.abs(viewport.scale - 1) > 0.05;
    if (isZoomed && activeField()) return;
    const hidden = document.documentElement.clientHeight - viewport.height - viewport.offsetTop;
    const next = activeField() && hidden > MIN_KEYBOARD_HEIGHT ? Math.round(hidden) : 0;
    if (next === keyboardHeight) return;
    const hasOpened = next > keyboardHeight;
    keyboardHeight = next;
    document.documentElement.style.setProperty('--keyboard-height', `${next}px`);
    if (hasOpened) requestAnimationFrame(reveal);
  };

  viewport.addEventListener('resize', measure);
  // Keyboards and their suggestion bar take a moment to settle.
  document.addEventListener('focusin', () => window.setTimeout(() => { measure(); reveal(); }, 350));
  document.addEventListener('focusout', () => window.setTimeout(measure, 100));
}
