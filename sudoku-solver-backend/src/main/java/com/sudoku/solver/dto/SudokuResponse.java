package com.sudoku.solver.dto;

import java.util.List;

public class SudokuResponse {
    
    private boolean success;
    private String message;
    private List<int[][]> solutions;
    private int solutionCount;

    public SudokuResponse() {}

    public SudokuResponse(boolean success, String message, List<int[][]> solutions) {
        this.success = success;
        this.message = message;
        this.solutions = solutions;
        this.solutionCount = solutions != null ? solutions.size() : 0;
    }

    public static SudokuResponse success(List<int[][]> solutions) {
        return new SudokuResponse(true, "Sudoku solved successfully", solutions);
    }

    public static SudokuResponse error(String message) {
        return new SudokuResponse(false, message, null);
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<int[][]> getSolutions() {
        return solutions;
    }

    public void setSolutions(List<int[][]> solutions) {
        this.solutions = solutions;
        this.solutionCount = solutions != null ? solutions.size() : 0;
    }

    public int getSolutionCount() {
        return solutionCount;
    }

    public void setSolutionCount(int solutionCount) {
        this.solutionCount = solutionCount;
    }
}
