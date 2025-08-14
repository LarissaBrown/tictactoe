// Cell Step Event
// Handle mouse input and animations

// Get reference to game manager
var game_manager = instance_find(obj_game_manager, 0);

// Check if mouse is hovering over cell
var mouse_in_cell = point_in_rectangle(mouse_x, mouse_y, 
                                      x - cell_width/2, y - cell_height/2,
                                      x + cell_width/2, y + cell_height/2);

// Update hover state
is_hovered = mouse_in_cell;

// Handle mouse click
if (mouse_in_cell && mouse_check_button_pressed(mb_left)) {
    if (cell_state == "" && game_manager.game_active && 
        game_manager.current_player == "X" && !game_manager.computer_thinking) {
        
        // Player makes a move
        make_move(index, "X");
        audio_play_sound(snd_place, 1, false);
        
        // Start computer thinking
        game_manager.computer_thinking = true;
        game_manager.computer_delay = 0;
    }
}

// Animate scale
scale = lerp(scale, target_scale, animation_speed);

// Update target scale based on hover and state
if (is_hovered && cell_state == "" && game_manager.game_active) {
    target_scale = 1.1;
} else {
    target_scale = 1.0;
} 