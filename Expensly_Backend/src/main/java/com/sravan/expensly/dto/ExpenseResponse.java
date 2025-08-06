package com.sravan.expensly.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ExpenseResponse {

    private long id;
    private String title;
    private String description;
    private double amount;
    private String category;
    private LocalDate date;
}
