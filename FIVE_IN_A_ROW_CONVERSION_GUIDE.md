# Five in a Row Conversion Guide

## Overview
This document outlines all changes required to convert the 3x3 Tic Tac Toe game to a 5x5 "Five in a Row" game. The game will require 5 consecutive pieces in a row (horizontally, vertically, or diagonally) to win.

## JavaScript Version Changes

### 1. HTML Structure Changes (`index.html`)

**Current:**
```html
<div class="game-board" id="gameBoard">
    <div class="cell" data-index="0"></div>
    <div class="cell" data-index="1"></div>
    <!-- ... 9 total cells -->
</div>
```

**Required Changes:**
- **Add 16 more cells** (total 25 cells for 5x5 grid)
- **Update data-index attributes** from 0-8 to 0-24
- **Update grid CSS** from 3 columns to 5 columns

**New Structure:**
```html
<div class="game-board" id="gameBoard">
    <div class="cell" data-index="0"></div>
    <div class="cell" data-index="1"></div>
    <div class="cell" data-index="2"></div>
    <div class="cell" data-index="3"></div>
    <div class="cell" data-index="4"></div>
    <div class="cell" data-index="5"></div>
    <!-- ... continue for all 25 cells -->
    <div class="cell" data-index="24"></div>
</div>
```

### 2. CSS Changes (`styles.css`)

**Current:**
```css
.game-board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
```

**Required Changes:**
- **Change grid columns** from `repeat(3, 1fr)` to `repeat(5, 1fr)`
- **Adjust cell sizes** for smaller cells in 5x5 grid
- **Update responsive breakpoints** for mobile optimization
- **Adjust container max-width** to accommodate larger board

**New CSS:**
```css
.game-board {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px; /* Smaller gap for more cells */
}

.cell {
    font-size: 2.5rem; /* Smaller font for more cells */
}

/* Mobile adjustments */
@media (max-width: 480px) {
    .cell {
        font-size: 2rem;
    }
    .game-board {
        gap: 6px;
    }
}
```

### 3. JavaScript Logic Changes (`script.js`)

#### A. Board Array Size
**Current:**
```javascript
this.board = Array(9).fill('');
```

**Required Change:**
```javascript
this.board = Array(25).fill(''); // 5x5 = 25 cells
```

#### B. Winning Combinations
**Current:**
```javascript
this.winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
];
```

**Required Changes:**
- **Add all 5-in-a-row combinations** for 5x5 grid
- **Include diagonal combinations** that span 5 cells
- **Update win detection logic** to check for 5 consecutive pieces

**New Combinations:**
```javascript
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
```

#### C. Win Detection Logic
**Current:**
```javascript
if (cells.filter(cell => cell === player).length === 2 && 
    cells.filter(cell => cell === '').length === 1) {
    return combination[cells.indexOf('')];
}
```

**Required Changes:**
- **Update logic** to check for 4 pieces + 1 empty (instead of 2 + 1)
- **Modify AI strategy** for 5-in-a-row patterns

**New Logic:**
```javascript
if (cells.filter(cell => cell === player).length === 4 && 
    cells.filter(cell => cell === '').length === 1) {
    return combination[cells.indexOf('')];
}
```

#### D. AI Strategy Updates
**Current:**
```javascript
let move = this.findWinningMove('O') || 
           this.findWinningMove('X') || 
           this.getCenterMove() || 
           this.getRandomMove();
```

**Required Changes:**
- **Update center move logic** (center is now position 12, not 4)
- **Add strategic positions** for 5x5 board
- **Enhance AI** to recognize 5-in-a-row patterns

**New AI Strategy:**
```javascript
let move = this.findWinningMove('O') || 
           this.findWinningMove('X') || 
           this.getStrategicMove() || 
           this.getCenterMove() || 
           this.getRandomMove();
```

#### E. Game Status Updates
**Current:**
```javascript
this.updateStatus('You win! 🎉');
```

**Required Changes:**
- **Update status messages** to reflect "Five in a Row"
- **Modify game title** and descriptions

**New Messages:**
```javascript
this.updateStatus('Five in a Row! You win! 🎉');
```

## GameMaker Version Changes

### 1. Room Layout Changes (`room_setup.md`)

**Current:**
- 3x3 grid layout
- 9 cell instances
- Specific positioning for 3x3

**Required Changes:**
- **Expand to 5x5 grid** (25 cell instances)
- **Update positioning** for larger board
- **Adjust room size** if needed for larger board

**New Layout:**
```
Row 1: (240, 120) (320, 120) (400, 120) (480, 120) (560, 120)
Row 2: (240, 200) (320, 200) (400, 200) (480, 200) (560, 200)
Row 3: (240, 280) (320, 280) (400, 280) (480, 280) (560, 280)
Row 4: (240, 360) (320, 360) (400, 360) (480, 360) (560, 360)
Row 5: (240, 440) (320, 440) (400, 440) (480, 440) (560, 440)
```

### 2. Game Manager Script Changes

#### A. Board Array (`scr_game_manager_create.gml`)
**Current:**
```gml
board = array_create(9, "");
```

**Required Change:**
```gml
board = array_create(25, ""); // 5x5 = 25 cells
```

#### B. Winning Combinations (`scr_game_manager_create.gml`)
**Current:**
```gml
winning_combinations = array_create(8);
winning_combinations[0] = [0, 1, 2];  // Top row
// ... 8 total combinations
```

**Required Changes:**
- **Expand array** to hold 12 combinations (5 rows + 5 columns + 2 diagonals)
- **Update all combinations** for 5-in-a-row patterns

**New Combinations:**
```gml
winning_combinations = array_create(12);
winning_combinations[0] = [0, 1, 2, 3, 4];   // Top row
winning_combinations[1] = [5, 6, 7, 8, 9];   // Second row
winning_combinations[2] = [10, 11, 12, 13, 14]; // Third row
winning_combinations[3] = [15, 16, 17, 18, 19]; // Fourth row
winning_combinations[4] = [20, 21, 22, 23, 24]; // Bottom row
winning_combinations[5] = [0, 5, 10, 15, 20];   // Left column
winning_combinations[6] = [1, 6, 11, 16, 21];   // Second column
winning_combinations[7] = [2, 7, 12, 17, 22];   // Third column
winning_combinations[8] = [3, 8, 13, 18, 23];   // Fourth column
winning_combinations[9] = [4, 9, 14, 19, 24];   // Right column
winning_combinations[10] = [0, 6, 12, 18, 24];  // Diagonal
winning_combinations[11] = [4, 8, 12, 16, 20];  // Diagonal
```

#### C. Cell Creation Loop (`scr_game_manager_create.gml`)
**Current:**
```gml
for (var i = 0; i < 9; i++) {
    var row = i div 3;
    var col = i mod 3;
    // ... cell creation
}
```

**Required Changes:**
- **Update loop** to create 25 cells instead of 9
- **Modify row/column calculation** for 5x5 grid

**New Loop:**
```gml
for (var i = 0; i < 25; i++) {
    var row = i div 5;
    var col = i mod 5;
    var cell_x = start_x + (col * cell_size);
    var cell_y = start_y + (row * cell_size);
    
    var cell = instance_create_layer(cell_x, cell_y, "Instances", obj_cell);
    cell.index = i;
    cell.board_index = i;
}
```

### 3. AI Logic Changes (`scr_computer_ai.gml`)

#### A. Winning Move Detection
**Current:**
```gml
if (player_count == 2 && empty_count == 1) {
    return combo[empty_index];
}
```

**Required Changes:**
- **Update logic** to check for 4 pieces + 1 empty
- **Modify pattern recognition** for 5-in-a-row

**New Logic:**
```gml
if (player_count == 4 && empty_count == 1) {
    return combo[empty_index];
}
```

#### B. Center Move Logic (`scr_computer_ai.gml`)
**Current:**
```gml
if (game_manager.board[4] == "") {
    return 4;
}
```

**Required Change:**
```gml
if (game_manager.board[12] == "") { // Center of 5x5 grid
    return 12;
}
```

#### C. Strategic Move Addition
**New Function Needed:**
```gml
function get_strategic_move() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    // Check for 3-in-a-row opportunities
    // Check for blocking 3-in-a-row
    // Prioritize corner positions
    // Return strategic move or -1
}
```

### 4. Win Detection Changes (`scr_check_winner.gml`)

**Current:**
```gml
for (var i = 0; i < 8; i++) {
    var combo = game_manager.winning_combinations[i];
    var a = combo[0];
    var b = combo[1];
    var c = combo[2];
    
    if (game_manager.board[a] != "" && 
        game_manager.board[a] == game_manager.board[b] && 
        game_manager.board[a] == game_manager.board[c]) {
        // Win detected
    }
}
```

**Required Changes:**
- **Update loop** to check 12 combinations instead of 8
- **Modify win condition** to check 5 cells instead of 3

**New Logic:**
```gml
for (var i = 0; i < 12; i++) {
    var combo = game_manager.winning_combinations[i];
    var a = combo[0];
    var b = combo[1];
    var c = combo[2];
    var d = combo[3];
    var e = combo[4];
    
    if (game_manager.board[a] != "" && 
        game_manager.board[a] == game_manager.board[b] && 
        game_manager.board[a] == game_manager.board[c] &&
        game_manager.board[a] == game_manager.board[d] &&
        game_manager.board[a] == game_manager.board[e]) {
        // Win detected
    }
}
```

### 5. UI Updates

#### A. Status Messages (`scr_game_manager_draw_gui.gml`)
**Current:**
```gml
draw_text(status_x, 30, "TIC TAC TOE");
```

**Required Changes:**
- **Update title** to reflect new game type
- **Modify status messages** for 5-in-a-row

**New Messages:**
```gml
draw_text(status_x, 30, "FIVE IN A ROW");
```

#### B. Score Display
**Current:**
```gml
draw_text(score_x - 50, score_y - 15, "You (X)");
```

**Required Changes:**
- **Update labels** to reflect new game type
- **Adjust positioning** for larger board

**New Labels:**
```gml
draw_text(score_x - 50, score_y - 15, "You (X) - Five in a Row");
```

## Additional Considerations

### 1. Performance Impact
- **Larger board** means more calculations
- **More winning combinations** to check
- **AI complexity** increases significantly

### 2. Game Balance
- **5-in-a-row** is much harder than 3-in-a-row
- **AI strategy** needs to be more sophisticated
- **Game length** will be significantly longer

### 3. UI/UX Adjustments
- **Smaller cells** may be harder to click on mobile
- **Board visibility** needs to be considered
- **Responsive design** becomes more critical

### 4. Testing Requirements
- **Test all 12 winning combinations**
- **Verify AI behavior** with larger board
- **Check mobile responsiveness**
- **Validate game balance**

## Implementation Priority

1. **Core Logic Changes** (Board size, win detection)
2. **UI Updates** (Grid layout, cell creation)
3. **AI Enhancements** (Strategic moves, pattern recognition)
4. **Polish & Testing** (Performance, balance, UX)

This conversion will create a significantly more complex and challenging game while maintaining the same core mechanics and visual appeal. 