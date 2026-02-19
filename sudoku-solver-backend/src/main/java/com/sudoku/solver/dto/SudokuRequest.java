package com.sudoku.solver.dto;

import jakarta.validation.constraints.NotNull;

public class SudokuRequest {
    
    @NotNull(message = "Board cannot be null")
    private int[][] board;

    public SudokuRequest() {}

    public SudokuRequest(int[][] board) {
        this.board = board;
    }

    public int[][] getBoard() {
        return board;
    }

    public void setBoard(int[][] board) {
        this.board = board;
    }
}
