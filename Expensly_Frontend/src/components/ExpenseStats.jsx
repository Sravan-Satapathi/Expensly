import React from "react";
import { TrendingUp, IndianRupee, Calendar, CreditCard } from 'lucide-react';

const Stats = ({ expenses }) => {

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    // === Calculations ===
    const thisMonthExpenses = expenses.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return (
            expenseDate.getFullYear() === currentYear &&
            expenseDate.getMonth() + 1 === currentMonth
        );
    });

    const thisMonthTotal = thisMonthExpenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    const thisYearExpenses = expenses.filter(
        (expense) => new Date(expense.date).getFullYear() === currentYear
    );

    const totalThisYear = thisYearExpenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    const avgPerMonth =
        currentMonth > 0 ? totalThisYear / currentMonth : 0;

    const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    const count = expenses.length;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    };

    const statCards = [
        {
            title: 'Total Expenses',
            value: formatCurrency(total),
            icon: IndianRupee,
            color: 'primary',
            bgColor: 'bg-primary'
        },
        {
            title: 'This Month',
            value: formatCurrency(thisMonthTotal),
            icon: Calendar,
            color: 'success',
            bgColor: 'bg-success'
        },
        {
            title: 'Monthly Avg (This Year)',
            value: formatCurrency(avgPerMonth),
            icon: TrendingUp,
            color: 'info',
            bgColor: 'bg-info'
        },
        {
            title: 'Total Transactions',
            value: count.toString(),
            icon: CreditCard,
            color: 'warning',
            bgColor: 'bg-warning'
        }
    ];

    return (
        <div className="mb-4">

            {/* === Stat Cards === */}
            <div className="row g-3">
                {statCards.map((stat, index) => (
                    <div key={index} className="col-md-6 col-lg-3">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className={`rounded-circle ${stat.bgColor} bg-opacity-10 p-3 me-3`}>
                                        <stat.icon size={24} className={`text-${stat.color}`} />
                                    </div>
                                    <div className="flex-grow-1">
                                        <p className="card-title small text-muted mb-1 fw-semibold">
                                            {stat.title}
                                        </p>
                                        <h5 className="mb-0 fw-bold">
                                            {stat.value}
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Stats;




// import React, { useState, useEffect } from "react";
// import { TrendingUp, IndianRupee, Calendar, CreditCard } from 'lucide-react';
//
// const Stats = ({ expenses }) => {
//     const [monthlyLimit, setMonthlyLimit] = useState(() => localStorage.getItem("monthlyLimit") || "");
//     const [limitStatus, setLimitStatus] = useState(""); // FIXED: previously it was set to monthlyLimit
//     const [limitInput, setLimitInput] = useState(monthlyLimit);
//     const [isLimitSet, setIsLimitSet] = useState(!!monthlyLimit);
//
//     const now = new Date();
//     const currentYear = now.getFullYear();
//     const currentMonth = now.getMonth() + 1;
//
//     const thisMonthExpenses = expenses.filter((expense) => {
//         const expenseDate = new Date(expense.date);
//         return (
//             expenseDate.getFullYear() === currentYear &&
//             expenseDate.getMonth() + 1 === currentMonth
//         );
//     });
//
//     const thisMonthTotal = thisMonthExpenses.reduce(
//         (sum, expense) => sum + Number(expense.amount),
//         0
//     );
//
//     const thisYearExpenses = expenses.filter(
//         (expense) => new Date(expense.date).getFullYear() === currentYear
//     );
//
//     const totalThisYear = thisYearExpenses.reduce(
//         (sum, expense) => sum + Number(expense.amount),
//         0
//     );
//
//     const avgPerMonth = currentMonth > 0 ? totalThisYear / currentMonth : 0;
//
//     const total = expenses.reduce(
//         (sum, expense) => sum + Number(expense.amount),
//         0
//     );
//
//     const count = expenses.length;
//
//     // Update limit status for badge
//     useEffect(() => {
//         const limit = Number(monthlyLimit);
//         if (limit > 0) {
//             const percent = (thisMonthTotal / limit) * 100;
//             if (percent >= 100) setLimitStatus("danger");
//             else if (percent >= 80) setLimitStatus("warning");
//             else setLimitStatus("safe");
//         } else {
//             setLimitStatus(""); // no limit set
//         }
//     }, [monthlyLimit, thisMonthTotal]);
//
//     const handleLimitChange = (e) => {
//         setLimitInput(e.target.value);
//     };
//
//     const handleLimitSet = () => {
//         if (limitInput !== "") {
//             setMonthlyLimit(limitInput);
//             localStorage.setItem("monthlyLimit", limitInput);
//             setIsLimitSet(true);
//         }
//     };
//
//     const resetLimit = () => {
//         setMonthlyLimit("");
//         setLimitInput("");
//         setIsLimitSet(false);
//         localStorage.removeItem("monthlyLimit");
//     };
//
//     const formatCurrency = (amount) => {
//         return new Intl.NumberFormat('en-IN', {
//             style: 'currency',
//             currency: 'INR'
//         }).format(amount);
//     };
//
//     const statCards = [
//         {
//             title: 'Total Expenses',
//             value: formatCurrency(total),
//             icon: IndianRupee,
//             color: 'primary',
//             bgColor: 'bg-primary'
//         },
//         {
//             title: 'This Month',
//             value: formatCurrency(thisMonthTotal),
//             icon: Calendar,
//             color: 'success',
//             bgColor: 'bg-success'
//         },
//         {
//             title: 'Monthly Average (This Year)',
//             value: formatCurrency(avgPerMonth),
//             icon: TrendingUp,
//             color: 'info',
//             bgColor: 'bg-info'
//         },
//         {
//             title: 'Total Transactions',
//             value: count.toString(),
//             icon: CreditCard,
//             color: 'warning',
//             bgColor: 'bg-warning'
//         }
//     ];
//
//     return (
//         <div className="mb-4">
//             <div className="row g-3 mb-3">
//                 {statCards.map((stat, index) => (
//                     <div key={index} className="col-md-6 col-lg-3">
//                         <div className="card border-0 shadow-sm h-100">
//                             <div className="card-body">
//                                 <div className="d-flex align-items-center">
//                                     <div className={`rounded-circle ${stat.bgColor} bg-opacity-10 p-3 me-3`}>
//                                         <stat.icon size={24} className={`text-${stat.color}`} />
//                                     </div>
//                                     <div className="flex-grow-1">
//                                         <p className="card-title small text-muted mb-1 fw-semibold">
//                                             {stat.title}
//                                         </p>
//                                         <h5 className="mb-0 fw-bold">
//                                             {stat.value}
//                                         </h5>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//
//             <div className="card border-0 shadow-sm">
//                 <div className="card-body">
//                     <h5 className="card-title fw-bold mb-3">Monthly Limit</h5>
//
//                     {isLimitSet ? (
//                         <>
//                             <p>
//                                 Limit: <strong>{formatCurrency(Number(monthlyLimit))}</strong>
//                             </p>
//                             <p className="mb-2">
//                                 Status:{" "}
//                                 <span className={`badge text-bg-${limitStatus}`}>
//                   {limitStatus === "safe" && "Safe"}
//                                     {limitStatus === "warning" && "Warning"}
//                                     {limitStatus === "danger" && "Exceeded"}
//                                     {limitStatus === "" && "No Limit Set"}
//                 </span>
//                             </p>
//                             <button className="btn btn-sm btn-outline-danger" onClick={resetLimit}>
//                                 Reset Limit
//                             </button>
//                         </>
//                     ) : (
//                         <div className="d-flex align-items-center gap-2">
//                             <input
//                                 type="number"
//                                 min="0"
//                                 step="1"
//                                 className="form-control"
//                                 value={limitInput}
//                                 onChange={handleLimitChange}
//                                 placeholder="Enter Monthly Limit"
//                             />
//                             <button
//                                 className="btn btn-outline-primary"
//                                 onClick={handleLimitSet}
//                                 disabled={!limitInput}
//                             >
//                                 Set Limit
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };
//
// export default Stats;

