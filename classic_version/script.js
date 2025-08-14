class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X'; // Human player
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
        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('status');
        this.resetBtn = document.getElementById('resetBtn');
        this.playerScoreElement = document.getElementById('playerScore');
        this.computerScoreElement = document.getElementById('computerScore');
        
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
                
                // Computer's turn with a small delay for better UX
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
        
        // Simple AI: Try to win, then block, then take center, then random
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
            
            // Check if two cells are filled by the player and one is empty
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
                
                // Highlight winning cells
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

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
}); 