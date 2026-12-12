export function findFiveLetterWords(words: Iterable<string>, input: string): string[] {
  const trimmed = input.trim();
  if (!/^[a-zA-Z]{1,5}$/.test(trimmed)) {
    throw new Error('Enter 1 to 5 English letters.');
  }
  const letters = trimmed.toLowerCase();
  const required = Array<number>(26).fill(0);
  for (const letter of letters) required[letter.charCodeAt(0) - 97]++;

  return [...words].filter(word => {
    if (!/^[a-z]{5}$/.test(word)) return false;
    const counts = Array<number>(26).fill(0);
    for (const letter of word) counts[letter.charCodeAt(0) - 97]++;
    return required.every((count, index) => counts[index] >= count);
  }).sort();
}
