package com.sudoku.solver;

import com.sudoku.solver.dto.SudokuResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SudokuService {

    public SudokuResponse solveSudoku(int[][] board) {
        try {
            List<int[][]> solutions = SudokuSolver.solve(board);
            
            if (solutions.isEmpty()) {
                return SudokuResponse.error("No solutions found for given Sudoku puzzle");
            }
            
            return SudokuResponse.success(solutions);
            
        } catch (Exception e) {
            return SudokuResponse.error("Error solving Sudoku: " + e.getMessage());
        }
    }
}
