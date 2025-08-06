package com.sravan.expensly.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ExpenseRequest {

    @NotBlank(message = "Title cannot be empty")
    private String title;
    private String description;
    @Positive(message = "Amount cannot be zero or negative")
    private double amount;
    @NotBlank(message = "Category cannot be empty")
    private String category;
    private LocalDate date;
}
