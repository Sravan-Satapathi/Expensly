package com.sravan.expensly.service;

import com.sravan.expensly.dto.ExpenseFilterRequest;
import com.sravan.expensly.dto.ExpenseRequest;
import com.sravan.expensly.dto.ExpenseResponse;

import java.util.List;

public interface ExpenseService {

    public ExpenseResponse addExpense(String userId, ExpenseRequest request);
    public ExpenseResponse updateExpense(String userId, long expenseId, ExpenseRequest request);
    public ExpenseResponse getExpense(String userId,long expenseId);
    public List<ExpenseResponse> getAllExpenses(String userId);
    public void deleteExpense(String userId, long expenseId);
    public List<ExpenseResponse> filterExpenses(String userId, ExpenseFilterRequest filterRequest);

}
