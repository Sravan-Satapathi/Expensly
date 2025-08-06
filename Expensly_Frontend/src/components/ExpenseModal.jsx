import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ExpenseModal = ({ show, onHide, onSave, expense = null, loading = false }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',
        category: 'Other',
        date: new Date().toISOString().split('T')[0]
    });

    const [errors, setErrors] = useState({});

    const categories = [
        'Food', 'Transportation', 'Entertainment', 'Healthcare',
        'Shopping', 'Utilities', 'Education', 'Travel', 'Other'
    ];

    useEffect(() => {
        if (expense) {
            setFormData({
                title: expense.title || '',
                description: expense.description || '',
                amount: expense.amount || '',
                category: expense.category || 'Other',
                date: expense.date || new Date().toISOString().split('T')[0]
            });
        } else {
            setFormData({
                title: '',
                description: '',
                amount: '',
                category: 'Other',
                date: new Date().toISOString().split('T')[0]
            });
        }
        setErrors({});
    }, [expense, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            newErrors.amount = 'Amount must be greater than 0';
        }

        if (!formData.date) {
            newErrors.date = 'Date is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const submitData = {
            ...formData,
            amount: parseFloat(formData.amount)
        };

        onSave(submitData);
    };

    if (!show) return null;

    return (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow">
                    <div className="modal-header border-0 pb-0">
                        <h5 className="modal-title fw-bold">
                            {expense ? 'Edit Expense' : 'Add New Expense'}
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onHide}
                            disabled={loading}
                        ></button>
                    </div>
                    <div className="modal-body pt-3">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="title" className="form-label fw-semibold">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter expense title"
                                    disabled={loading}
                                />
                                {errors.title && (
                                    <div className="invalid-feedback">{errors.title}</div>
                                )}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description" className="form-label fw-semibold">
                                    Description
                                </label>
                                <textarea
                                    className="form-control"
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter description (optional)"
                                    rows="3"
                                    maxLength="255"
                                    disabled={loading}
                                ></textarea>
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="amount" className="form-label fw-semibold">
                                        Amount *
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">₹</span>
                                        <input
                                            type="number"
                                            className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                                            id="amount"
                                            name="amount"
                                            value={formData.amount}
                                            onChange={handleChange}
                                            placeholder="0.00"
                                            step="0.01"
                                            min="0"
                                            disabled={loading}
                                        />
                                        {errors.amount && (
                                            <div className="invalid-feedback">{errors.amount}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label htmlFor="category" className="form-label fw-semibold">
                                        Category
                                    </label>
                                    <select
                                        className="form-control"
                                        id="category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        disabled={loading}
                                    >
                                        {categories.map(category => (
                                            <option key={category} value={category}>
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label htmlFor="date" className="form-label fw-semibold">
                                    Date *
                                </label>
                                <input
                                    type="date"
                                    className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                {errors.date && (
                                    <div className="invalid-feedback">{errors.date}</div>
                                )}
                            </div>

                            <div className="d-flex gap-2 justify-content-end">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={onHide}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-outline-custom"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            {expense ? 'Updating...' : 'Adding...'}
                                        </>
                                    ) : (
                                        expense ? 'Update Expense' : 'Add Expense'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpenseModal;