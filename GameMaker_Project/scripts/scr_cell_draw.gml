// Cell Draw Event
// Draw cell appearance and state

// Set up drawing
draw_set_halign(fa_center);
draw_set_valign(fa_middle);

// Determine cell color
var draw_color = cell_color;
if (is_winning) {
    draw_color = c_green;
} else if (is_hovered && cell_state == "") {
    draw_color = hover_color;
}

// Draw cell background
draw_set_color(draw_color);
draw_sprite_ext(spr_cell, 0, x, y, scale, scale, 0, c_white, 1);

// Draw cell content based on state
if (cell_state == "X") {
    draw_set_color(c_red);
    draw_sprite_ext(spr_x, 0, x, y, scale, scale, 0, c_white, 1);
} else if (cell_state == "O") {
    draw_set_color(c_blue);
    draw_sprite_ext(spr_o, 0, x, y, scale, scale, 0, c_white, 1);
}

// Draw cell border
draw_set_color(c_black);
draw_set_line_width(2);
draw_rectangle(x - cell_width/2, y - cell_height/2, 
              x + cell_width/2, y + cell_height/2, false); 