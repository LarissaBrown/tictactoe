// Game Manager Draw GUI Event
// Draw UI elements (scores, status, buttons)

// Set up drawing
draw_set_font(fnt_game);
draw_set_halign(fa_center);
draw_set_valign(fa_middle);

// Draw background
draw_sprite_ext(spr_background, 0, 0, 0, room_width, room_height, 0, c_white, 1);

// Draw title
draw_set_color(c_black);
draw_set_font(fnt_title);
draw_text(status_x, 30, "TIC TAC TOE");

// Draw status text
draw_set_color(c_dkgray);
draw_set_font(fnt_game);
draw_text(status_x, status_y, status_text);

// Draw score board
var score_width = 200;
var score_height = 60;
var score_x1 = score_x - score_width / 2;
var score_y1 = score_y - score_height / 2;

// Score background
draw_set_color(c_ltgray);
draw_rectangle(score_x1, score_y1, score_x1 + score_width, score_y1 + score_height, false);

// Player score
draw_set_color(c_red);
draw_text(score_x - 50, score_y - 15, "You (X)");
draw_set_color(c_black);
draw_set_font(fnt_score);
draw_text(score_x - 50, score_y + 15, string(player_score));

// Computer score
draw_set_color(c_blue);
draw_text(score_x + 50, score_y - 15, "Computer (O)");
draw_set_color(c_black);
draw_text(score_x + 50, score_y + 15, string(computer_score));

// Draw reset button
var button_width = 150;
var button_height = 40;
var button_x1 = button_x - button_width / 2;
var button_y1 = button_y - button_height / 2;

// Check if mouse is over button
var mouse_over_button = point_in_rectangle(mouse_x, mouse_y, button_x1, button_y1, 
                                          button_x1 + button_width, button_y1 + button_height);

// Button background
if (mouse_over_button) {
    draw_set_color(c_ltgray);
} else {
    draw_set_color(c_gray);
}
draw_rectangle(button_x1, button_y1, button_x1 + button_width, button_y1 + button_height, false);

// Button text
draw_set_color(c_black);
draw_set_font(fnt_game);
draw_text(button_x, button_y, "New Game");

// Handle button click
if (mouse_over_button && mouse_check_button_pressed(mb_left)) {
    reset_game();
    audio_play_sound(snd_button, 1, false);
} 