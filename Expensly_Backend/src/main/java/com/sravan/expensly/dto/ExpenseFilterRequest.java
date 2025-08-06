package com.sravan.expensly.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ExpenseFilterRequest {
    private String category;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double minAmount;
    private Double maxAmount;
    private String keyword;
}
