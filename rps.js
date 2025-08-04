const readline = require('readline');

// Base Player class
class Player {
  constructor(name) {
    this.name = name;
  }

  makeMove() {
    // Overridden by subclasses
  }
}

// HumanPlayer subclass
class HumanPlayer extends Player {
  async makeMove() {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question(`${this.name}, enter rock, paper, or scissors: `, (answer) => {
        const move = answer.trim().toLowerCase();
        if (["rock", "paper", "scissors"].includes(move)) {
          rl.close();
          resolve(move);
        } else {
          console.log("Invalid input. Try again.");
          rl.close();
          resolve(this.makeMove()); // Recursively re-prompt
        }
      });
    });
  }
}

// ComputerPlayer subclass
class ComputerPlayer extends Player {
  makeMove() {
    const options = ["rock", "paper", "scissors"];
    const move = options[Math.floor(Math.random() * options.length)];
    console.log(`${this.name} chooses: ${move}`);
    return move;
  }
}

// Game class
class Game {
  constructor(human, computer) {
    this.human = human;
    this.computer = computer;
    this.humanWins = 0;
    this.computerWins = 0;
    this.draws = 0;
  }

 getWinner(humanMove, computerMove) {
    if (humanMove === computerMove) return 'draw';
    if(

    
      (humanMove === 'rock' && computerMove === 'scissors') ||
      (humanMove === 'paper' && computerMove === 'rock') ||
      (humanMove === 'scissors' && computerMove === 'paper')
    ) return 'human';
    return 'computer';
  }

  async playRound() {
    const humanMove = await this.human.makeMove();
    const computerMove = this.computer.makeMove();

    const result = this.getWinner(humanMove, computerMove);
    if (result === 'human') {
      console.log("\x1b[32m%s\x1b[0m", "You win this round!");
      this.humanWins++;
    } else if (result === 'computer') {
      console.log("\x1b[31m%s\x1b[0m", "Computer wins this round!");
      this.computerWins++;
    } else {
      console.log("\x1b[33m%s\x1b[0m", "It's a draw!");
      this.draws++;
    }
  }

  async startGame(rounds = 3) {
    console.log(`Starting Rock-Paper-Scissors for ${rounds} rounds...\n`);

    for (let i = 0; i < rounds; i++) {
      console.log(`\n Round ${i + 1}`);
      await this.playRound();
    }

    console.log("\n Game Over!");
    console.log(`You: ${this.humanWins} | Computer: ${this.computerWins} | Draws: ${this.draws}`);

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question("\nDo you want to play again? (yes/no): ", (answer) => {
      rl.close();
      if (answer.trim().toLowerCase() === 'yes') {
        const newGame = new Game(new HumanPlayer("You"), new ComputerPlayer("Computer"));
        newGame.startGame(rounds);
      } else {
        console.log("Thanks for playing!");
      }
    });
  }
}

// Start the game
const game = new Game(new HumanPlayer("You"), new ComputerPlayer("Computer"));
game.startGame(3);
