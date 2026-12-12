import './style.css';
import { loadDictionary } from './dictionary';
import { findFiveLetterWords } from './finder';

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing interface element: ${id}`);
  return found as T;
}

const form = element<HTMLFormElement>('finder-form');
const letters = element<HTMLInputElement>('letters');
const status = element<HTMLParagraphElement>('finder-status');
const results = element<HTMLOListElement>('finder-results');
const find = element<HTMLButtonElement>('find');
let controller: AbortController | undefined;

function reset(): void {
  controller?.abort();
  controller = undefined;
  results.replaceChildren();
  letters.removeAttribute('aria-invalid');
  find.disabled = false;
}

letters.addEventListener('input', () => {
  reset();
  status.textContent = 'Letters changed. Find words to update the results.';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  reset();
  try {
    // Validate before loading the dictionary.
    findFiveLetterWords([], letters.value);
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : 'Unable to find words.';
    letters.setAttribute('aria-invalid', 'true');
    letters.focus();
    return;
  }

  const current = new AbortController();
  controller = current;
  find.disabled = true;
  status.textContent = 'Loading dictionary and finding words...';
  try {
    const words = await loadDictionary(new URL('./words.txt', document.baseURI), current.signal);
    if (controller !== current) return;
    const matches = findFiveLetterWords(words, letters.value);
    const fragment = document.createDocumentFragment();
    for (const word of matches) {
      const item = document.createElement('li');
      item.textContent = word;
      fragment.append(item);
    }
    results.replaceChildren(fragment);
    status.textContent = matches.length
      ? `${matches.length} words found, in alphabetical order.`
      : 'No matching words. Try different letters.';
  } catch (error) {
    if (controller !== current) return;
    status.textContent = error instanceof Error ? error.message : 'Unable to find words.';
  } finally {
    if (controller === current) {
      controller = undefined;
      find.disabled = false;
    }
  }
});

element<HTMLButtonElement>('clear-letters').addEventListener('click', () => {
  reset();
  letters.value = '';
  status.textContent = 'Letters cleared.';
  letters.focus();
});
