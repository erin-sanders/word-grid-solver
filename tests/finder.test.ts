import { describe, expect, it } from 'vitest';
import { findFiveLetterWords } from '../src/finder';

describe('five-letter word finder', () => {
  const words = ['level', 'eagle', 'steel', 'hello', 'elate', 'eerie', 'tree', 'eleven', 'Level', 'le-el'];

  it('finds all five-letter words containing every letter in any position', () => {
    expect(findFiveLetterWords(words, ' Le ')).toEqual(['eagle', 'elate', 'hello', 'level', 'steel']);
    expect(findFiveLetterWords(words, 'EAGLE')).toEqual(['eagle']);
  });

  it('requires repeated letters to occur at least as often as entered', () => {
    expect(findFiveLetterWords(words, 'ee')).toEqual(['eagle', 'eerie', 'elate', 'level', 'steel']);
    expect(findFiveLetterWords(words, 'eee')).toEqual(['eerie']);
    expect(findFiveLetterWords(words, 'zz')).toEqual([]);
  });

  it('rejects empty, long, non-English, and non-letter input', () => {
    for (const input of ['', 'abcdef', 'a b', 'é', 'K', 'a1']) {
      expect(() => findFiveLetterWords(words, input)).toThrow('Enter 1 to 5 English letters.');
    }
  });
});
