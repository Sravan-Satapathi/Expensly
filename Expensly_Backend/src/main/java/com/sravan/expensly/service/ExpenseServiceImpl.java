package com.sravan.expensly.service;

import com.sravan.expensly.authentication.exception.BusinessException;
import com.sravan.expensly.dto.ExpenseFilterRequest;
import com.sravan.expensly.dto.ExpenseRequest;
import com.sravan.expensly.dto.ExpenseResponse;
import com.sravan.expensly.entity.ExpenseEntity;
import com.sravan.expensly.repository.ExpenseRepository;
import com.sravan.expensly.specification.ExpenseSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpenseServiceImpl implements ExpenseService{

    private final ExpenseRepository expenseRepository;
    @Override
    public ExpenseResponse addExpense(String userId, ExpenseRequest request){
        ExpenseEntity expense=ExpenseEntity.builder()
                .userId(userId)
                .title(request.getTitle())
                .description(request.getDescription())
                .amount(request.getAmount())
                .category(request.getCategory())
                .date(request.getDate())
                .createdAt(LocalDateTime.now())
                .build();
        return convertToResponse(expenseRepository.save(expense));
    }

    @Override
    public ExpenseResponse updateExpense(String userId, long expenseId, ExpenseRequest request){
        ExpenseEntity expense=expenseRepository.findById(expenseId)
                .orElseThrow(() -> new BusinessException("Expense not found",HttpStatus.NOT_FOUND));

        if (!expense.getUserId().equals(userId)){
            throw new BusinessException("Unauthorized",HttpStatus.UNAUTHORIZED);
        }

        expense.setTitle(request.getTitle());
        expense.setDescription(request.getDescription());
        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setDate(request.getDate());

        return convertToResponse(expenseRepository.save(expense));
    }

    @Override
    public ExpenseResponse getExpense(String userId,long expenseId){
        ExpenseEntity expense=expenseRepository.findById(expenseId)
                .orElseThrow(() -> new BusinessException("Expense not found",HttpStatus.NOT_FOUND));

        if(!expense.getUserId().equals(userId)){
            throw new BusinessException("Unauthorized",HttpStatus.UNAUTHORIZED);
        }
        return convertToResponse(expense);
    }

    @Override
    public List<ExpenseResponse> getAllExpenses(String userId){
        return expenseRepository.findByUserId(userId)
                .stream()
                .map(this::convertToResponse)
                .sorted(Comparator.comparing(ExpenseResponse::getDate).reversed())
                .collect(Collectors.toList());
    }

    @Override
    public void deleteExpense(String userId, long expenseId){
        ExpenseEntity expense=expenseRepository.findById(expenseId)
                .orElseThrow(() -> new BusinessException("Expense not found",HttpStatus.NOT_FOUND));

        if (!expense.getUserId().equals(userId)) {
            throw new BusinessException("Unauthorized",HttpStatus.UNAUTHORIZED);
        }
        expenseRepository.delete(expense);
    }

    private ExpenseResponse convertToResponse(ExpenseEntity expense) {
        return ExpenseResponse.builder()
                .id(expense.getId())
                .title(expense.getTitle())
                .description(expense.getDescription())
                .amount(expense.getAmount())
                .category(expense.getCategory())
                .date(expense.getDate())
                .build();
    }

    @Override
    public List<ExpenseResponse> filterExpenses(String userId, ExpenseFilterRequest filterRequest) {
        Specification<ExpenseEntity> spec = Specification.where(ExpenseSpecification.hasUserId(userId));

        if (filterRequest.getCategory() != null) {
            spec = spec.and(ExpenseSpecification.hasCategory(filterRequest.getCategory()));
        }

        if (filterRequest.getStartDate() != null) {
            spec = spec.and(ExpenseSpecification.dateAfter(filterRequest.getStartDate()));
        }

        if (filterRequest.getEndDate() != null) {
            spec = spec.and(ExpenseSpecification.dateBefore(filterRequest.getEndDate()));
        }

        if (filterRequest.getMinAmount() != null) {
            spec = spec.and(ExpenseSpecification.amountGTE(filterRequest.getMinAmount()));
        }

        if (filterRequest.getMaxAmount() != null) {
            spec = spec.and(ExpenseSpecification.amountLTE(filterRequest.getMaxAmount()));
        }

        if (filterRequest.getKeyword() != null && !filterRequest.getKeyword().isEmpty()) {
            spec = spec.and(ExpenseSpecification.titleOrDescContains(filterRequest.getKeyword()));
        }

        return expenseRepository.findAll(spec)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
}
