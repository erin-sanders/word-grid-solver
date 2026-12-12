export async function loadDictionary(url: URL, signal?: AbortSignal): Promise<string[]> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('The English dictionary could not be loaded. Reload the page and try again.');
  }
  const words = (await response.text()).split(/\r?\n/).filter(Boolean);
  if (words.length === 0 || words.some(word => !/^[a-z]+$/.test(word))) {
    throw new Error('The bundled dictionary is empty or invalid. Please report this deployment error.');
  }
  return words;
}
