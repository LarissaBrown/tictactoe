// Game Manager Step Event
// Handle game flow and computer AI

// Handle computer thinking delay
if (computer_thinking) {
    computer_delay += 1;
    if (computer_delay >= 60) {  // 1 second delay (60 frames at 60fps)
        computer_thinking = false;
        computer_delay = 0;
        computer_move();
    }
}

// Check for game end conditions
if (!game_active) {
    // Game is over, wait for reset
    return;
}

// Update status text based on current state
if (computer_thinking) {
    status_text = "Computer thinking...";
} else if (current_player == "X") {
    status_text = "Your turn (X)";
} else {
    status_text = "Computer's turn (O)";
} 