// Script: check_winner
// Returns: true if there's a winner, false otherwise
// Checks all winning combinations and highlights winning cells

function check_winner() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    // Check each winning combination
    for (var i = 0; i < 8; i++) {
        var combo = game_manager.winning_combinations[i];
        var a = combo[0];
        var b = combo[1];
        var c = combo[2];
        
        // Check if all three cells have the same non-empty value
        if (game_manager.board[a] != "" && 
            game_manager.board[a] == game_manager.board[b] && 
            game_manager.board[a] == game_manager.board[c]) {
            
            // Highlight winning cells
            highlight_winning_cells(combo);
            return true;
        }
    }
    
    return false;
}

// Helper function to highlight winning cells
function highlight_winning_cells(combo) {
    for (var i = 0; i < 3; i++) {
        var cell = instance_find(obj_cell, combo[i]);
        cell.is_winning = true;
        
        // Animate winning cells
        cell.scale = 1.2;
        cell.target_scale = 1.0;
    }
} 