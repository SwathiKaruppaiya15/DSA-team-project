---
# Sudoku Solver Application

A full-stack 4x4 Sudoku Solver built with a production-grade Spring Boot backend and a frontend-ready architecture.

This project demonstrates optimized backtracking, heuristic-driven solving, clean architecture principles, and containerized deployment.

---

## Project Structure

```
dsa-project/
├── frontend/           # Frontend application (UI layer)
├── backend/            # Spring Boot backend API
└── README.md           # Project documentation
```

---

## Architecture Overview

This project follows clean architecture principles with clear separation of concerns:

* Controller Layer → REST API endpoints
* Service Layer → Business logic and solver integration
* Solver Engine → Optimized backtracking implementation
* Validation Layer → Structured input validation and error handling

### Tech Stack

**Backend**

* Java 17+
* Spring Boot
* Maven
* Docker
* SLF4J Logging

**Frontend**

* Framework-agnostic (React, Angular, Vue ready)

---

## Solver Engine Highlights

### Backtracking with Bitmasking

Efficient constraint tracking using bit manipulation for row, column, and subgrid validation.

### MRV (Minimum Remaining Values) Heuristic

Selects the cell with the fewest legal values first to reduce the branching factor and improve performance.

### Stateless and Thread-Safe

Designed to handle concurrent API requests without shared mutable state.

### Structured Error Handling

Consistent JSON responses with proper HTTP status codes.

---

## Quick Start

### Run Backend with Maven

```bash
cd backend
mvn clean package
java -jar target/sudoku-solver-1.0.0.jar
```

Backend runs at:

```
http://localhost:8080
```

---

### Run with Docker

```bash
docker-compose up --build
```

This includes:

* Containerized backend
* Health check support
* Production-ready configuration

---

## API Usage

### Solve Sudoku

**Endpoint**

```
POST /api/v1/sudoku/solve
```

**Request Body Example**

```json
{
  "grid": [
    [1, 0, 0, 4],
    [0, 0, 3, 0],
    [0, 3, 0, 0],
    [2, 0, 0, 1]
  ]
}
```

**Successful Response**

```json
{
  "status": "SOLVED",
  "solution": [
    [1, 2, 3, 4],
    [4, 1, 3, 2],
    [3, 4, 1, 2],
    [2, 3, 4, 1]
  ],
  "executionTimeMs": 2
}
```

---

## Development Guide

### Backend Structure

```
backend/
└── src/main/java/com/sudoku/solver/
    ├── controller/
    ├── service/
    ├── solver/
    ├── validation/
    └── exception/
```

* `controller/` → REST endpoints
* `service/` → Business logic
* `solver/` → Core algorithm
* `validation/` → Input checks
* `exception/` → Global error handling

---

## Performance Considerations

* Bitmask-based constraint tracking
* MRV heuristic for reduced recursion depth
* Early pruning of invalid states
* Execution time monitoring

Worst-case complexity remains exponential, but it is optimized for efficient 4x4 performance.

---

## Production-Ready Features

* Versioned API endpoints
* Structured logging
* Health checks
* Docker deployment
* Clean error contract
* Stateless design

---

## Future Enhancements

* 9x9 Sudoku support
* Step-by-step backtracking visualization
* Difficulty generator
* Rate limiting
* CI/CD integration
* Expanded unit and integration test coverage

