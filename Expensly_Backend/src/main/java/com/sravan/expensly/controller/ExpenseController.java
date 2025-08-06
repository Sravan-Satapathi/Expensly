package com.sravan.expensly.controller;

import com.sravan.expensly.authentication.exception.BusinessException;
import com.sravan.expensly.dto.ExpenseFilterRequest;
import com.sravan.expensly.dto.ExpenseRequest;
import com.sravan.expensly.dto.ExpenseResponse;
import com.sravan.expensly.service.ExpenseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.CurrentSecurityContext;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ExpenseResponse addExpense(@Valid @RequestBody ExpenseRequest request,
                                      @CurrentSecurityContext(expression = "authentication?.name") String email){
        try{
            return expenseService.addExpense(email,request);
        } catch(Exception e){
            throw new BusinessException("Expense is not created. Try later",HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ExpenseResponse getExpenseById(@PathVariable long id,
                                          @CurrentSecurityContext(expression = "authentication?.name") String email){
        return expenseService.getExpense(email,id);
    }

    @GetMapping
    public List<ExpenseResponse> getAllExpenses(
            @CurrentSecurityContext(expression = "authentication?.name") String email){
        return expenseService.getAllExpenses(email);
    }

    @PutMapping("/{id}")
    public ExpenseResponse updateExpense(@PathVariable long id,
                                         @Valid @RequestBody ExpenseRequest request,
                                         @CurrentSecurityContext(expression = "authentication?.name") String email){
        return expenseService.updateExpense(email,id,request);
    }

    @DeleteMapping("/{id}")
    public void deleteExpense(@PathVariable long id,
                              @CurrentSecurityContext(expression = "authentication?.name") String email){
        expenseService.deleteExpense(email,id);
    }

    @PostMapping("/filter")
    public List<ExpenseResponse> filterExpenses(@RequestBody ExpenseFilterRequest request,
                                                @CurrentSecurityContext(expression = "authentication?.name") String email) {
        try{
            return expenseService.filterExpenses(email, request);
        } catch (Exception e) {
            throw new BusinessException("Something went wrong. Try later",HttpStatus.BAD_REQUEST);
        }
    }


}
