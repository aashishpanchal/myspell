# My Spell

A simple and fun command-line spell-checking game. Test your spelling skills and see how high you can score!

## Features

- Interactive command-line interface.
- Real-time spell checking.
- Score tracking for correct and incorrect spellings.
- Suggestions for misspelled words.
- Graceful exit with a final score.

## Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/my-spell.git
    cd my-spell
    ```
2.  **Install dependencies:**
    ```bash
    bun install
    ```
3.  **Build the project:**
    ```bash
    bun build
    ```

## Usage

1.  **Run the game:**
    ```bash
    bun start
    ```
2.  **Start playing:**
    - Enter a word or sentence and press `Enter`.
    - The game will tell you if your spelling is correct and update your score.
    - If you make a mistake, it will provide suggestions.
3.  **Exit the game:**
    - Type `exit` and press `Enter` to quit the game.
    - Your final score will be displayed.

## Development

- **Run in development mode:**
  ```bash
  bun dev
  ```
- **Lint and format:**
  ```bash
  bun lint
  bun format
  ```
- **Build executable:**
  ```bash
  bun build:exe
  ```

## Dependencies

- [chalk](https.paka.dev/npm/chalk@5.3.0): For terminal string styling.
- [fast-spell](https://www.npmjs.com/package/fast-spell): A fast spell checker for Node.js.

## Author

- **Aashish Panchal** <<aipanchal51@gmail.com>>

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
