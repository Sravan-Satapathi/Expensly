package com.sravan.expensly.repository;

import com.sravan.expensly.entity.ExpenseEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<ExpenseEntity,Long>, JpaSpecificationExecutor<ExpenseEntity> {

    List<ExpenseEntity> findByUserId(String userId);
}
