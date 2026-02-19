# Sudoku Solver Frontend

React frontend application for solving 4x4 Sudoku puzzles.

## Features

- 4x4 grid input with validation
- Only allows numbers 1-4
- Solve button with loading states
- Displays multiple solutions
- Responsive design
- Error handling
- Fetch API integration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Main application component
├── SudokuGrid.jsx       # 4x4 grid input component
├── SolutionsDisplay.jsx # Solutions display component
├── main.jsx             # Application entry point
└── index.css            # Global styles
```

## API Integration

The frontend connects to the backend API at `http://localhost:8080/api/solve`

### Request Format

```json
POST /api/solve
{
  "board": [
    [1, 0, 3, 0],
    [0, 0, 0, 2],
    [0, 2, 0, 0],
    [4, 0, 0, 3]
  ]
}
```

### Response Format

```json
{
  "success": true,
  "message": "Sudoku solved successfully",
  "solutions": [...],
  "solutionCount": 1
}
```

## Features

### Input Validation
- Only accepts numbers 1-4
- Empty cells represented as 0
- Real-time validation

### Solution Display
- Shows all found solutions
- Each solution in separate 4x4 grid
- Solution count display

### Error Handling
- Network error handling
- API error responses
- User-friendly error messages

### Responsive Design
- Mobile-friendly layout
- Touch-friendly inputs
- Adaptive grid sizing

## Technology Stack

- React 18
- Vite
- CSS3 (Grid & Flexbox)
- Fetch API
- Modern JavaScript (ES6+)
