package com.sravan.expensly.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name="expenses")
@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ExpenseEntity {

    @Column(nullable = false)
    private String userId;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(nullable = false)
    private String title;
    private String description;
    @Column(nullable = false)
    private double amount;
    private String category;
    private LocalDate date;
    private LocalDateTime createdAt;
}
