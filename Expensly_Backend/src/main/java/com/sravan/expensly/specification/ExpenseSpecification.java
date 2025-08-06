package com.sravan.expensly.specification;

import com.sravan.expensly.entity.ExpenseEntity;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;

public class ExpenseSpecification {

    public static Specification<ExpenseEntity> hasUserId(String userId) {
        return (root, query, cb) -> cb.equal(root.get("userId"), userId);
    }

    public static Specification<ExpenseEntity> hasCategory(String category) {
        return (root, query, cb) -> cb.equal(root.get("category"), category);
    }

    public static Specification<ExpenseEntity> titleOrDescContains(String keyword) {
        return (root, query, cb) ->
                cb.or(
                        cb.like(cb.lower(root.get("title")), "%" + keyword.toLowerCase() + "%"),
                        cb.like(cb.lower(root.get("description")), "%" + keyword.toLowerCase() + "%")
                );
    }

    public static Specification<ExpenseEntity> dateAfter(LocalDate start) {
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("date"), start.atStartOfDay());
    }

    public static Specification<ExpenseEntity> dateBefore(LocalDate end) {
        return (root, query, cb) -> cb.lessThanOrEqualTo(root.get("date"), end.atTime(23, 59, 59));
    }

    public static Specification<ExpenseEntity> amountGTE(Double min) {
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("amount"), min);
    }

    public static Specification<ExpenseEntity> amountLTE(Double max) {
        return (root, query, cb) -> cb.lessThanOrEqualTo(root.get("amount"), max);
    }

}
