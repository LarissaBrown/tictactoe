# Tic Tac Toe & Five in a Row Games

A dual-game system featuring both classic 3x3 Tic Tac Toe and the challenging 5x5 Five in a Row game. Choose your preferred game mode from an intuitive menu system.

## Games Included

### 🎮 Classic Tic Tac Toe
- **Grid**: 3x3 traditional board
- **Win Condition**: 3 in a row (horizontally, vertically, or diagonally)
- **Difficulty**: Easy to moderate
- **Game Length**: Quick games, perfect for short breaks

### 🎯 Five in a Row
- **Grid**: 5x5 expanded board
- **Win Condition**: 5 in a row (horizontally, vertically, or diagonally)
- **Difficulty**: Challenging
- **Game Length**: Longer strategic games

## Features

- 🎨 **Beautiful Menu System** with game previews
- 🤖 **Intelligent Computer AI** for both game modes
- 📱 **Mobile-First Design** optimized for all devices
- 🎨 **Modern UI** with smooth animations and visual feedback
- 📊 **Separate Score Tracking** for each game mode
- ✨ **Visual Effects** with winning combinations highlighted
- 🔄 **Easy Navigation** between games and menu

## How to Play

1. **Open the Game**: Open `index.html` in any modern web browser
2. **Choose Game Mode**: Select from the menu:
   - **Classic Tic Tac Toe**: Traditional 3x3 gameplay
   - **Five in a Row**: Strategic 5x5 gameplay
3. **Play**: Click on empty cells to place your X
4. **Computer Response**: The AI will automatically make its move
5. **Win**: Get the required number in a row to win
6. **Switch Games**: Use "Back to Menu" to try the other game mode

## Computer AI Strategy

### Classic Tic Tac Toe AI:
1. **Win**: If it can win in one move, it will
2. **Block**: If you can win in one move, it will block you
3. **Center**: If the center is available, it will take it
4. **Random**: Otherwise, it makes a random move

### Five in a Row AI:
1. **Win**: If it can win in one move, it will
2. **Block**: If you can win in one move, it will block you
3. **Strategic**: Looks for 3-in-a-row opportunities
4. **Center**: Takes the center position if available
5. **Corners**: Prioritizes corner positions
6. **Random**: Makes a random move if no better option

## Game Comparison

| Feature | Classic Tic Tac Toe | Five in a Row |
|---------|-------------------|---------------|
| Board Size | 3x3 (9 cells) | 5x5 (25 cells) |
| Win Condition | 3 in a row | 5 in a row |
| Winning Combinations | 8 patterns | 12 patterns |
| Game Length | 5-9 moves | 10-25 moves |
| Difficulty | Easy | Challenging |
| Strategy | Tactical | Strategic |

## Files Structure

```
tictactoe/
├── index.html              # Main HTML with menu and both games
├── styles.css              # CSS for menu and both game modes
├── script.js               # JavaScript for menu and game logic
├── README.md               # This file
├── classic_version/        # Backup of original classic game
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
└── FIVE_IN_A_ROW_CONVERSION_GUIDE.md  # Conversion documentation
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

## Running the Games

No build process required! Simply:

1. Download or clone the files
2. Open `index.html` in your web browser
3. Choose your game mode from the menu
4. Start playing!

## Mobile Experience

Both games are designed mobile-first and include:
- Touch-friendly large buttons
- Responsive design that works on all screen sizes
- Optimized spacing and typography for mobile devices
- Smooth animations that work well on mobile
- Easy navigation between games

## Game Tips

### Classic Tic Tac Toe:
- Try to control the center position
- Look for opportunities to create multiple winning paths
- Block your opponent's winning moves

### Five in a Row:
- Start in the center for maximum strategic options
- Build multiple potential winning lines
- Pay attention to both offensive and defensive moves
- Corner positions are valuable for creating diagonal opportunities

## Development Notes

The game system uses:
- **Modular JavaScript classes** for each game type
- **CSS Grid** for responsive board layouts
- **Event delegation** for efficient cell handling
- **Separate score tracking** for independent game statistics
- **Smooth transitions** between menu and game screens

Enjoy playing both game modes! 🎮 