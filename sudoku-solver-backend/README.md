# Sudoku Solver Backend

Spring Boot backend API for solving 4x4 Sudoku puzzles.

## Features

- REST API endpoint for solving 4x4 Sudoku puzzles
- Backtracking algorithm implementation
- Validates row, column, and 2x2 box constraints
- Returns up to 5 possible solutions
- CORS enabled for frontend (localhost:5173)
- Proper error handling

## API Endpoints

### POST /api/solve

Solves a 4x4 Sudoku puzzle.

**Request:**
```json
{
  "board": [
    [1, 0, 3, 0],
    [0, 0, 0, 2],
    [0, 2, 0, 0],
    [4, 0, 0, 3]
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Sudoku solved successfully",
  "solutions": [
    [
      [1, 4, 3, 2],
      [3, 1, 4, 2],
      [2, 3, 1, 4],
      [4, 2, 3, 1]
    ]
  ],
  "solutionCount": 1
}
```

### GET /api/health

Health check endpoint.

**Response:**
```
OK
```

## Running the Application

### Using Maven

```bash
mvn clean package
java -jar target/sudoku-solver-backend-1.0.0.jar
```

### Using Spring Boot Maven Plugin

```bash
mvn spring-boot:run
```

The application will start on port 8080.

## Project Structure

```
src/main/java/com/sudoku/solver/
├── SudokuSolverApplication.java    # Main application class
├── SudokuController.java           # REST API controller
├── SudokuService.java              # Business logic layer
├── SudokuSolver.java               # Core solving algorithm
└── dto/
    ├── SudokuRequest.java          # Request DTO
    └── SudokuResponse.java         # Response DTO
```

## Technology Stack

- Java 17
- Spring Boot 3.2.0
- Maven
- Jackson (JSON processing)
- Jakarta Validation

## Configuration

The application is configured to:
- Run on port 8080
- Accept CORS requests from localhost:5173
- Validate incoming requests
- Return up to 5 solutions per puzzle
