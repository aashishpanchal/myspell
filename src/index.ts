import game from './game';
import atom from './atom';
import spell from './spell';
import readline from 'readline';

const main = async () => {
  await spell.loadDic();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });

  atom.drawBanner();

  game(rl);
};

void main();
