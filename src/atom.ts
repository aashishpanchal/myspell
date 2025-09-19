import chalk from 'chalk';
import readline from 'readline';

class Atom {
  drawBanner = () => {
    console.log(
      chalk.magentaBright('==================================='),
    );
    console.log(
      chalk.cyanBright('🎉 Welcome to the Spell Check Game! 🎉'),
    );
    console.log(
      chalk.magentaBright('===================================\n'),
    );
    console.log(chalk.gray("Type 'exit' to quit.\n"));
  };

  updateUI = (
    stats: {correct: number; wrong: number},
    message: string = '',
  ) => {
    readline.moveCursor(process.stdout, 0, -3);
    readline.clearScreenDown(process.stdout);

    if (message) console.log(message);

    const total = stats.correct + stats.wrong;
    console.log(chalk.cyanBright(`⭐ Score: ${stats.correct}`));
    console.log(
      chalk.gray(
        `📊 Stats → Attempts: ${total} | Correct: ${stats.correct} | Wrong: ${stats.wrong}`,
      ),
    );
  };
}

export default new Atom();
