// Script: computer_move
// Computer AI that makes intelligent moves
// Strategy: Win -> Block -> Center -> Random

function computer_move() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    // Find the best move
    var move = find_winning_move("O") || 
               find_winning_move("X") || 
               get_center_move() || 
               get_random_move();
    
    // Make the move
    make_move(move, "O");
    audio_play_sound(snd_place, 1, false);
}

// Find a winning move for the given player
function find_winning_move(player) {
    var game_manager = instance_find(obj_game_manager, 0);
    
    for (var i = 0; i < 8; i++) {
        var combo = game_manager.winning_combinations[i];
        var a = combo[0];
        var b = combo[1];
        var c = combo[2];
        
        var cells = [game_manager.board[a], game_manager.board[b], game_manager.board[c]];
        
        // Check if two cells are filled by the player and one is empty
        var player_count = 0;
        var empty_count = 0;
        var empty_index = -1;
        
        for (var j = 0; j < 3; j++) {
            if (cells[j] == player) {
                player_count++;
            } else if (cells[j] == "") {
                empty_count++;
                empty_index = j;
            }
        }
        
        if (player_count == 2 && empty_count == 1) {
            return combo[empty_index];
        }
    }
    
    return -1; // No winning move found
}

// Get center move if available
function get_center_move() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    if (game_manager.board[4] == "") {
        return 4;
    }
    
    return -1; // Center not available
}

// Get a random available move
function get_random_move() {
    var game_manager = instance_find(obj_game_manager, 0);
    var empty_cells = [];
    
    // Find all empty cells
    for (var i = 0; i < 9; i++) {
        if (game_manager.board[i] == "") {
            array_push(empty_cells, i);
        }
    }
    
    // Return random empty cell
    if (array_length(empty_cells) > 0) {
        return empty_cells[irandom(array_length(empty_cells) - 1)];
    }
    
    return -1; // No moves available
} 