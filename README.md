# Sudoku Solver Application

A full-stack application for solving 4x4 Sudoku puzzles with a production-grade Spring Boot backend.

## Project Structure

```
dsa-project/
├── frontend/          # Frontend application (to be implemented)
├── backend/           # Spring Boot backend API
└── README.md         # This file
```

## Backend Features

- Clean architecture with separated layers
- Optimized backtracking solver with bitmasking
- MRV (Minimum Remaining Values) heuristic
- Thread-safe and stateless implementation
- Comprehensive validation with structured error responses
- Performance monitoring and logging
- Docker-ready deployment

## Quick Start

### Backend

Navigate to the backend directory:

```bash
cd backend
```

Run with Maven:
```bash
mvn clean package
java -jar target/sudoku-solver-1.0.0.jar
```

Or with Docker:
```bash
docker-compose up
```

The backend will be available at `http://localhost:8080`

### Frontend

The frontend directory is ready for implementation. You can use any modern frontend framework to consume the backend API.

## API Documentation

See `backend/README.md` for detailed API documentation.

## Development

### Backend Development

All backend code is located in the `backend/` directory with the following structure:

- `src/main/java/com/sudoku/solver/` - Java source code
- `src/main/resources/` - Configuration files
- `src/test/` - Test files

### Frontend Development

The `frontend/` directory is prepared for frontend implementation. Connect to the backend API at `http://localhost:8080/api/v1/sudoku/solve`

## Architecture

- **Backend**: Spring Boot with clean architecture principles
- **Frontend**: Ready for modern frontend framework implementation
- **API**: RESTful API with versioned endpoints
- **Deployment**: Docker containerization with health checks
