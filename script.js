// Global variables for game management
let currentGame = null;
let classicGame = null;
let fiveGame = null;

// Menu management functions
function startGame(gameType) {
    // Hide menu screen
    document.getElementById('menuScreen').classList.remove('active');
    
    if (gameType === 'classic') {
        // Show classic game screen
        document.getElementById('classicGameScreen').classList.add('active');
        if (!classicGame) {
            classicGame = new ClassicTicTacToe();
        }
        currentGame = classicGame;
    } else if (gameType === 'five') {
        // Show five in a row game screen
        document.getElementById('fiveGameScreen').classList.add('active');
        if (!fiveGame) {
            fiveGame = new FiveInARow();
        }
        currentGame = fiveGame;
    }
}

function returnToMenu() {
    // Hide all game screens
    document.getElementById('classicGameScreen').classList.remove('active');
    document.getElementById('fiveGameScreen').classList.remove('active');
    
    // Show menu screen
    document.getElementById('menuScreen').classList.add('active');
    
    // Reset current game
    currentGame = null;
}

// Classic Tic Tac Toe Game Class
class ClassicTicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.playerScore = 0;
        this.computerScore = 0;
        
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells = document.querySelectorAll('#classicGameBoard .cell');
        this.statusElement = document.getElementById('classicStatus');
        this.resetBtn = document.getElementById('classicResetBtn');
        this.playerScoreElement = document.getElementById('classicPlayerScore');
        this.computerScoreElement = document.getElementById('classicComputerScore');
        
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        
        this.updateDisplay();
    }
    
    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);
        
        if (this.board[index] === '' && this.gameActive && this.currentPlayer === 'X') {
            this.makeMove(index, 'X');
            
            if (this.gameActive) {
                this.currentPlayer = 'O';
                this.updateStatus();
                
                setTimeout(() => {
                    this.computerMove();
                }, 500);
            }
        }
    }
    
    makeMove(index, player) {
        this.board[index] = player;
        this.cells[index].textContent = player;
        this.cells[index].classList.add(player.toLowerCase());
        
        if (this.checkWinner()) {
            this.handleGameEnd();
        } else if (this.board.every(cell => cell !== '')) {
            this.handleDraw();
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateStatus();
        }
    }
    
    computerMove() {
        if (!this.gameActive) return;
        
        let move = this.findWinningMove('O') || 
                   this.findWinningMove('X') || 
                   this.getCenterMove() || 
                   this.getRandomMove();
        
        this.makeMove(move, 'O');
    }
    
    findWinningMove(player) {
        for (let combination of this.winningCombinations) {
            const [a, b, c] = combination;
            const cells = [this.board[a], this.board[b], this.board[c]];
            
            if (cells.filter(cell => cell === player).length === 2 && 
                cells.filter(cell => cell === '').length === 1) {
                return combination[cells.indexOf('')];
            }
        }
        return null;
    }
    
    getCenterMove() {
        return this.board[4] === '' ? 4 : null;
    }
    
    getRandomMove() {
        const emptyCells = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(index => index !== null);
        
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }
    
    checkWinner() {
        for (let combination of this.winningCombinations) {
            const [a, b, c] = combination;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                
                combination.forEach(index => {
                    this.cells[index].classList.add('winning');
                });
                
                return true;
            }
        }
        return false;
    }
    
    handleGameEnd() {
        this.gameActive = false;
        const winner = this.currentPlayer;
        
        if (winner === 'X') {
            this.playerScore++;
            this.updateStatus('You win! 🎉');
        } else {
            this.computerScore++;
            this.updateStatus('Computer wins! 🤖');
        }
        
        this.updateScores();
    }
    
    handleDraw() {
        this.gameActive = false;
        this.updateStatus("It's a draw! 🤝");
    }
    
    updateStatus(message = null) {
        if (message) {
            this.statusElement.textContent = message;
        } else {
            const playerName = this.currentPlayer === 'X' ? 'Your turn (X)' : 'Computer thinking...';
            this.statusElement.textContent = playerName;
        }
    }
    
    updateScores() {
        this.playerScoreElement.textContent = this.playerScore;
        this.computerScoreElement.textContent = this.computerScore;
    }
    
    updateDisplay() {
        this.updateStatus();
        this.updateScores();
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });
        
        this.updateDisplay();
    }
}

// Five in a Row Game Class
class FiveInARow {
    constructor() {
        this.board = Array(25).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.playerScore = 0;
        this.computerScore = 0;
        
        this.winningCombinations = [
            // Rows (5 combinations)
            [0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14], 
            [15, 16, 17, 18, 19], [20, 21, 22, 23, 24],
            
            // Columns (5 combinations)
            [0, 5, 10, 15, 20], [1, 6, 11, 16, 21], [2, 7, 12, 17, 22],
            [3, 8, 13, 18, 23], [4, 9, 14, 19, 24],
            
            // Diagonals (2 combinations)
            [0, 6, 12, 18, 24], [4, 8, 12, 16, 20]
        ];
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.cells = document.querySelectorAll('#fiveGameBoard .cell-five');
        this.statusElement = document.getElementById('fiveStatus');
        this.resetBtn = document.getElementById('fiveResetBtn');
        this.playerScoreElement = document.getElementById('fivePlayerScore');
        this.computerScoreElement = document.getElementById('fiveComputerScore');
        
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });
        
        this.resetBtn.addEventListener('click', () => this.resetGame());
        
        this.updateDisplay();
    }
    
    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);
        
        if (this.board[index] === '' && this.gameActive && this.currentPlayer === 'X') {
            this.makeMove(index, 'X');
            
            if (this.gameActive) {
                this.currentPlayer = 'O';
                this.updateStatus();
                
                setTimeout(() => {
                    this.computerMove();
                }, 500);
            }
        }
    }
    
    makeMove(index, player) {
        this.board[index] = player;
        this.cells[index].textContent = player;
        this.cells[index].classList.add(player.toLowerCase());
        
        if (this.checkWinner()) {
            this.handleGameEnd();
        } else if (this.board.every(cell => cell !== '')) {
            this.handleDraw();
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateStatus();
        }
    }
    
    computerMove() {
        if (!this.gameActive) return;
        
        let move = this.findWinningMove('O') || 
                   this.findWinningMove('X') || 
                   this.getStrategicMove() || 
                   this.getCenterMove() || 
                   this.getRandomMove();
        
        this.makeMove(move, 'O');
    }
    
    findWinningMove(player) {
        for (let combination of this.winningCombinations) {
            const [a, b, c, d, e] = combination;
            const cells = [this.board[a], this.board[b], this.board[c], this.board[d], this.board[e]];
            
            if (cells.filter(cell => cell === player).length === 4 && 
                cells.filter(cell => cell === '').length === 1) {
                return combination[cells.indexOf('')];
            }
        }
        return null;
    }
    
    getStrategicMove() {
        // Check for 3-in-a-row opportunities
        for (let combination of this.winningCombinations) {
            const [a, b, c, d, e] = combination;
            const cells = [this.board[a], this.board[b], this.board[c], this.board[d], this.board[e]];
            
            // Check for 3 O's and 2 empty spaces
            if (cells.filter(cell => cell === 'O').length === 3 && 
                cells.filter(cell => cell === '').length === 2) {
                return combination[cells.indexOf('')];
            }
            
            // Check for 3 X's and 2 empty spaces (blocking)
            if (cells.filter(cell => cell === 'X').length === 3 && 
                cells.filter(cell => cell === '').length === 2) {
                return combination[cells.indexOf('')];
            }
        }
        
        // Prioritize corner positions
        const corners = [0, 4, 20, 24];
        for (let corner of corners) {
            if (this.board[corner] === '') {
                return corner;
            }
        }
        
        return null;
    }
    
    getCenterMove() {
        return this.board[12] === '' ? 12 : null; // Center of 5x5 grid
    }
    
    getRandomMove() {
        const emptyCells = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(index => index !== null);
        
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }
    
    checkWinner() {
        for (let combination of this.winningCombinations) {
            const [a, b, c, d, e] = combination;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c] &&
                this.board[a] === this.board[d] &&
                this.board[a] === this.board[e]) {
                
                combination.forEach(index => {
                    this.cells[index].classList.add('winning');
                });
                
                return true;
            }
        }
        return false;
    }
    
    handleGameEnd() {
        this.gameActive = false;
        const winner = this.currentPlayer;
        
        if (winner === 'X') {
            this.playerScore++;
            this.updateStatus('Five in a Row! You win! 🎉');
        } else {
            this.computerScore++;
            this.updateStatus('Five in a Row! Computer wins! 🤖');
        }
        
        this.updateScores();
    }
    
    handleDraw() {
        this.gameActive = false;
        this.updateStatus("It's a draw! 🤝");
    }
    
    updateStatus(message = null) {
        if (message) {
            this.statusElement.textContent = message;
        } else {
            const playerName = this.currentPlayer === 'X' ? 'Your turn (X)' : 'Computer thinking...';
            this.statusElement.textContent = playerName;
        }
    }
    
    updateScores() {
        this.playerScoreElement.textContent = this.playerScore;
        this.computerScoreElement.textContent = this.computerScore;
    }
    
    updateDisplay() {
        this.updateStatus();
        this.updateScores();
    }
    
    resetGame() {
        this.board = Array(25).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });
        
        this.updateDisplay();
    }
}

// Initialize the menu when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Menu is already active by default
    console.log('Game Menu Loaded - Choose your game mode!');
}); 