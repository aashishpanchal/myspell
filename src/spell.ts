import SpellChecker from 'fast-spell';

class Spell {
  #spell = new SpellChecker();
  #isLoaded = false;

  loadDic = async () => {
    const dicPath =
      'https://raw.githubusercontent.com/The-Best-Codes/fast-spell/main/data/en_US-web.dic';
    const affPath =
      'https://raw.githubusercontent.com/The-Best-Codes/fast-spell/main/data/en_US-web.aff';

    // Load dynamically
    await this.#spell.loadDictionaries(dicPath, affPath);
    this.#isLoaded = true;
  };

  correct = (text: string) => {
    if (!this.#isLoaded) throw new Error('Spell checker not loaded');

    text = text.toLowerCase();
    const words = text.split(/\s+/);
    let allCorrect = true;

    const correctedWords = words.map(word => {
      if (this.#spell.check(word)) return word;
      allCorrect = false;
      const suggestions = this.#spell.suggest(word);
      return suggestions.length > 0 ? suggestions[0] : word;
    });

    const suggestions = words.flatMap(word =>
      this.#spell.check(word) ? [] : this.#spell.suggest(word).slice(0, 3),
    );

    return {
      corrected: correctedWords.join(' '),
      isCorrect: allCorrect,
      suggestions,
    };
  };
}

export default new Spell();
