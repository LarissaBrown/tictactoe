// Script: handle_game_end
// Handles when a player wins the game

function handle_game_end() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    game_manager.game_active = false;
    var winner = game_manager.current_player;
    
    if (winner == "X") {
        game_manager.player_score++;
        game_manager.status_text = "You win! 🎉";
        audio_play_sound(snd_win, 1, false);
        
        // Create win particles
        create_win_particles();
    } else {
        game_manager.computer_score++;
        game_manager.status_text = "Computer wins! 🤖";
        audio_play_sound(snd_win, 1, false);
    }
}

// Script: handle_draw
// Handles when the game ends in a draw

function handle_draw() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    game_manager.game_active = false;
    game_manager.status_text = "It's a draw! 🤝";
    audio_play_sound(snd_draw, 1, false);
}

// Script: reset_game
// Resets the game to start a new round

function reset_game() {
    var game_manager = instance_find(obj_game_manager, 0);
    
    // Reset game state
    game_manager.game_active = true;
    game_manager.current_player = "X";
    game_manager.computer_thinking = false;
    game_manager.computer_delay = 0;
    
    // Clear board
    for (var i = 0; i < 9; i++) {
        game_manager.board[i] = "";
    }
    
    // Reset all cells
    var cell_count = instance_number(obj_cell);
    for (var i = 0; i < cell_count; i++) {
        var cell = instance_find(obj_cell, i);
        cell.cell_state = "";
        cell.is_winning = false;
        cell.scale = 1;
        cell.target_scale = 1;
    }
    
    // Update status
    game_manager.status_text = "Your turn (X)";
}

// Script: create_win_particles
// Creates particle effects for wins

function create_win_particles() {
    // Create particle burst at center of screen
    var center_x = room_width / 2;
    var center_y = room_height / 2;
    
    // Create particle system (if using GameMaker's particle system)
    // This is a placeholder - actual implementation depends on particle system setup
    /*
    part_type_create(pt_win);
    part_type_sprite(pt_win, spr_particle, false, false, true);
    part_type_size(pt_win, 0.5, 1.5, -0.1, 0);
    part_type_color2(pt_win, c_yellow, c_red);
    part_type_alpha3(pt_win, 0.5, 1, 0);
    part_type_speed(pt_win, 2, 5, -0.1, 0);
    part_type_direction(pt_win, 0, 360, 0, 0);
    part_type_life(pt_win, 30, 60);
    
    part_particles_create(global.part_system, center_x, center_y, pt_win, 20);
    */
} 