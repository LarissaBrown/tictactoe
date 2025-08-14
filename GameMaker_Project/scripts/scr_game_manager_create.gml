// Game Manager Create Event
// Initialize game state and variables

// Game board (3x3 grid)
board = array_create(9, "");

// Game state
current_player = "X";  // Human player starts
game_active = true;
computer_thinking = false;
computer_delay = 0;

// Scores
player_score = 0;
computer_score = 0;

// Winning combinations (rows, columns, diagonals)
winning_combinations = array_create(8);
winning_combinations[0] = [0, 1, 2];  // Top row
winning_combinations[1] = [3, 4, 5];  // Middle row
winning_combinations[2] = [6, 7, 8];  // Bottom row
winning_combinations[3] = [0, 3, 6];  // Left column
winning_combinations[4] = [1, 4, 7];  // Middle column
winning_combinations[5] = [2, 5, 8];  // Right column
winning_combinations[6] = [0, 4, 8];  // Diagonal
winning_combinations[7] = [2, 4, 6];  // Diagonal

// UI positions
status_x = room_width / 2;
status_y = 50;
score_x = room_width / 2;
score_y = room_height - 50;
button_x = room_width / 2;
button_y = room_height - 100;

// Game status text
status_text = "Your turn (X)";

// Create cell instances in 3x3 grid
var cell_size = 80;
var start_x = room_width / 2 - (cell_size * 1.5);
var start_y = room_height / 2 - (cell_size * 1.5);

for (var i = 0; i < 9; i++) {
    var row = i div 3;
    var col = i mod 3;
    var cell_x = start_x + (col * cell_size);
    var cell_y = start_y + (row * cell_size);
    
    var cell = instance_create_layer(cell_x, cell_y, "Instances", obj_cell);
    cell.index = i;
    cell.board_index = i;
} 