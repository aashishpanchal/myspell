import atom from './atom';
import chalk from 'chalk';
import spell from './spell';
import type {Interface} from 'readline';

const STATS = {
  wrong: 0,
  correct: 0,
};

const game = (rl: Interface) => {
  rl.question(chalk.yellow('\nEnter a word or sentence: '), input => {
    const text = input.trim();

    if (!text) {
      atom.updateUI(STATS, chalk.red('⚠️ Please enter some text.'));
      return game(rl);
    }
    if (text.toLowerCase() === 'exit') {
      atom.updateUI(
        STATS,
        chalk.green('👋 Thanks for playing!') +
          '\n' +
          chalk.cyanBright(`🏆 Final Score: ${STATS.correct}`),
      );
      rl.close();
      return;
    }

    const {corrected, isCorrect, suggestions} = spell.correct(text);

    if (isCorrect) {
      STATS.correct++;
      atom.updateUI(
        STATS,
        chalk.green('✅ Correct spelling! +1 point 🎯'),
      );
    } else {
      STATS.wrong++;
      let msg =
        chalk.red('❌ Oops! Spelling mistake.') +
        '\n' +
        chalk.blueBright(`Did you mean: ${corrected}?`);
      if (suggestions.length > 1) {
        msg +=
          '\n' +
          chalk.gray('Other suggestions: ') +
          chalk.magenta(suggestions.join(', '));
      }
      atom.updateUI(STATS, msg);
    }

    game(rl);
  });
};

export default game;
