// Script: make_move
// Parameters: index (cell index), player ("X" or "O")
// Makes a move and updates game state

function make_move(index, player) {
    var game_manager = instance_find(obj_game_manager, 0);
    
    // Update board
    game_manager.board[index] = player;
    
    // Update cell
    var cell = instance_find(obj_cell, index);
    cell.cell_state = player;
    
    // Animate the move
    cell.scale = 0.5;
    cell.target_scale = 1.0;
    
    // Check for win or draw
    if (check_winner()) {
        handle_game_end();
    } else if (is_board_full()) {
        handle_draw();
    } else {
        // Switch players
        game_manager.current_player = (game_manager.current_player == "X") ? "O" : "X";
    }
}

// Helper function to check if board is full
function is_board_full() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    for (var i = 0; i < 9; i++) {
        if (game_manager.board[i] == "") {
            return false;
        }
    }
    return true;
} 