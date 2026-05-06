# N-Queens Visualizer

An interactive website to learn and visualize the **N-Queens Problem** using a backtracking algorithm.

## Problem Statement
Place N queens on an N×N chessboard such that no two queens attack each other.
- `Q` = Queen, `#` = Empty space
- Constraints: `1 ≤ n ≤ 9`

## Examples
- **n=4** → 2 solutions: `["#Q##","###Q","Q###","##Q#"]` and `["##Q#","Q###","###Q","#Q##"]`
- **n=1** → 1 solution: `["Q"]`

## Project Structure
```
n-queens-visualizer/
├── index.html
└── src/
    ├── styles/
    │   ├── main.css          # Design system
    │   └── animations.css    # Keyframes & transitions
    └── js/
        ├── app.js            # Entry point
        ├── state.js          # Global state
        ├── solver/
        │   ├── nQueens.js    # Core algorithm
        │   └── stepSolver.js # Generator for animation
        ├── ui/
        │   ├── board.js      # Board rendering
        │   ├── controls.js   # UI event handlers
        │   ├── stats.js      # Stats & counters
        │   └── theme.js      # Dark/light mode
        └── utils/
            ├── helpers.js    # Utility functions
            └── constants.js  # App constants
```

## Usage
Open in XAMPP: `http://localhost/Internship/n-queens-visualizer/`

## Features
- Live step-by-step backtracking animation
- Adjustable speed (Slow / Normal / Fast)
- Pause / Resume / Step controls
- Real-time solutions gallery
- Dark & Light mode
- Solution count stats for n=1..9
