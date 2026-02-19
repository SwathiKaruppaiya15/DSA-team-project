package com.sudoku.solver;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "4x4 Sudoku Solver Backend is running! 🚀";
    }
}
