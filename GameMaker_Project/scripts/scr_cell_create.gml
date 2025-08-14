// Cell Create Event
// Initialize individual cell properties

// Cell properties
index = 0;           // Cell index (0-8)
board_index = 0;     // Board position
cell_state = "";     // Empty, "X", or "O"
is_winning = false;  // Part of winning combination
is_hovered = false;  // Mouse hover state

// Cell dimensions
cell_width = 80;
cell_height = 80;

// Animation properties
scale = 1;
target_scale = 1;
animation_speed = 0.1;

// Visual properties
cell_color = c_white;
hover_color = c_ltgray; 