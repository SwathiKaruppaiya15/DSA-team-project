package com.sudoku.solver;

import java.util.ArrayList;
import java.util.List;

public class SudokuSolver {
    private static final int SIZE = 4;
    private static final int BOX_SIZE = 2;
    private static final int MAX_SOLUTIONS = 5;

    public static List<int[][]> solve(int[][] board) {
        List<int[][]> solutions = new ArrayList<>();
        if (!isValidBoard(board)) {
            return solutions;
        }
        backtrack(board, solutions);
        return solutions;
    }

    private static boolean isValidBoard(int[][] board) {
        if (board == null || board.length != SIZE) {
            return false;
        }
        
        for (int i = 0; i < SIZE; i++) {
            if (board[i] == null || board[i].length != SIZE) {
                return false;
            }
            for (int j = 0; j < SIZE; j++) {
                if (board[i][j] < 0 || board[i][j] > 4) {
                    return false;
                }
            }
        }
        
        // Check if initial numbers are valid
        for (int i = 0; i < SIZE; i++) {
            for (int j = 0; j < SIZE; j++) {
                if (board[i][j] != 0) {
                    int num = board[i][j];
                    board[i][j] = 0; // Temporarily remove to check
                    if (!isValidPlacement(board, i, j, num)) {
                        return false;
                    }
                    board[i][j] = num; // Restore
                }
            }
        }
        
        return true;
    }

    private static void backtrack(int[][] board, List<int[][]> solutions) {
        if (solutions.size() >= MAX_SOLUTIONS) {
            return;
        }

        int[] emptyCell = findEmptyCell(board);
        if (emptyCell == null) {
            solutions.add(deepCopy(board));
            return;
        }

        int row = emptyCell[0];
        int col = emptyCell[1];

        for (int num = 1; num <= 4; num++) {
            if (isValidPlacement(board, row, col, num)) {
                board[row][col] = num;
                backtrack(board, solutions);
                board[row][col] = 0;
            }
        }
    }

    private static int[] findEmptyCell(int[][] board) {
        for (int i = 0; i < SIZE; i++) {
            for (int j = 0; j < SIZE; j++) {
                if (board[i][j] == 0) {
                    return new int[]{i, j};
                }
            }
        }
        return null;
    }

    private static boolean isValidPlacement(int[][] board, int row, int col, int num) {
        // Check row
        for (int j = 0; j < SIZE; j++) {
            if (board[row][j] == num) {
                return false;
            }
        }

        // Check column
        for (int i = 0; i < SIZE; i++) {
            if (board[i][col] == num) {
                return false;
            }
        }

        // Check 2x2 box
        int boxStartRow = (row / BOX_SIZE) * BOX_SIZE;
        int boxStartCol = (col / BOX_SIZE) * BOX_SIZE;
        for (int i = boxStartRow; i < boxStartRow + BOX_SIZE; i++) {
            for (int j = boxStartCol; j < boxStartCol + BOX_SIZE; j++) {
                if (board[i][j] == num) {
                    return false;
                }
            }
        }

        return true;
    }

    private static int[][] deepCopy(int[][] original) {
        int[][] copy = new int[SIZE][SIZE];
        for (int i = 0; i < SIZE; i++) {
            System.arraycopy(original[i], 0, copy[i], 0, SIZE);
        }
        return copy;
    }
}
