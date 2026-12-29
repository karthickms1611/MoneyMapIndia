
function calculateBalance() {

    const salaryInput = document.getElementById("salary").value;
    const expensesInput = document.getElementById("expenses").value;
    const emiInput = document.getElementById("emi").value;

    // Check whether all fields are entered
    if (
        salaryInput.trim() === "" ||
        expensesInput.trim() === "" ||
        emiInput.trim() === ""
    ) {
        document.getElementById("result").innerText =
            "Please enter all three amounts.";
        return;
    }

    const salary = Number(salaryInput);
    const expenses = Number(expensesInput);
    const emi = Number(emiInput);

    // Validate negative values
    if (salary < 0 || expenses < 0 || emi < 0) {
        document.getElementById("result").innerText =
            "Amounts cannot be negative.";
        return;
    }

    // Calculate balance
    const balance = salary - expenses - emi;

    // Format result in Indian currency style
    const formattedBalance = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(balance);

     const resultElement = document.getElementById("result");

    resultElement.innerText =
        "Your remaining balance is " + formattedBalance;

    if (balance > 0) {
        resultElement.style.color = "#16865b";
    }
    else if (balance < 0) {
        resultElement.style.color = "#dc2626";
    }
    else {
        resultElement.style.color = "#64748b";
    }
}


function calculateEMI() {

    // Get input values
    const loanAmountInput =
        document.getElementById("loanAmount").value;

    const interestRateInput =
        document.getElementById("interestRate").value;

    const loanTenureInput =
        document.getElementById("loanTenure").value;

    // Validate empty inputs
    if (
        loanAmountInput.trim() === "" ||
        interestRateInput.trim() === "" ||
        loanTenureInput.trim() === ""
    ) {
        document.getElementById("emiResult").innerText =
            "Please enter all loan details.";
        document.getElementById("emiDetails").innerText = "";
        return;
    }

    // Convert inputs into numbers
    const principal = Number(loanAmountInput);
    const annualRate = Number(interestRateInput);
    const years = Number(loanTenureInput);

    // Validate input values
    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(years) ||
        principal <= 0 ||
        annualRate < 0 ||
        years <= 0
    ) {
        document.getElementById("emiResult").innerText =
            "Please enter valid loan details.";
        document.getElementById("emiDetails").innerText = "";
        return;
    }

    // Calculate monthly interest rate and tenure
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    let emi;

    // Handle zero-interest loans
    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);

        emi =
            principal * monthlyRate * factor /
            (factor - 1);
    }

    // Calculate total repayment and interest
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Format Indian currency
    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(amount);

    // Display results
    document.getElementById("emiResult").innerText =
        "Your Monthly EMI is " + formatCurrency(emi);

    document.getElementById("emiDetails").innerText =
        "Total Interest: " + formatCurrency(totalInterest) +
        " | Total Repayment: " + formatCurrency(totalPayment);
}


function clearBalance() {

    // Clear all input fields
    document.getElementById("salary").value = "";
    document.getElementById("expenses").value = "";
    document.getElementById("emi").value = "";

    // Reset result message
    const resultElement = document.getElementById("result");

    resultElement.innerText = "Your result will appear here.";
    resultElement.style.color = "#64748b";
}



function clearEMI() {

    // Clear all EMI input fields
    document.getElementById("loanAmount").value = "";
    document.getElementById("interestRate").value = "";
    document.getElementById("loanTenure").value = "";

    // Reset EMI result message
    const emiResultElement =
        document.getElementById("emiResult");

    emiResultElement.innerText =
        "Your EMI will appear here.";

    emiResultElement.style.color = "#64748b";

    // Clear additional EMI details
    document.getElementById("emiDetails").innerText = "";
}

function calculatePrepayment() {
    const resultElement = document.getElementById("prepaymentResult");
    const detailsElement = document.getElementById("prepaymentDetails");

    const balanceInput = document.getElementById("loanBalance").value;
    const rateInput = document.getElementById("prepayRate").value;
    const yearsInput = document.getElementById("remainingTenure").value;
    const extraInput = document.getElementById("extraMonthlyPayment").value;

    if (
        balanceInput.trim() === "" ||
        rateInput.trim() === "" ||
        yearsInput.trim() === "" ||
        extraInput.trim() === ""
    ) {
        resultElement.innerText = "Please enter all loan details.";
        detailsElement.innerText = "";
        return;
    }

    const principal = Number(balanceInput);
    const annualRate = Number(rateInput);
    const years = Number(yearsInput);
    const extraPayment = Number(extraInput);
    const months = Math.round(years * 12);

    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(years) ||
        !Number.isFinite(extraPayment) ||
        principal <= 0 ||
        annualRate < 0 ||
        years <= 0 ||
        extraPayment < 0 ||
        months < 1
    ) {
        resultElement.innerText = "Please enter valid loan details.";
        detailsElement.innerText = "";
        return;
    }

    const monthlyRate = annualRate / 12 / 100;

    let regularEMI;
    if (monthlyRate === 0) {
        regularEMI = principal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);
        regularEMI = principal * monthlyRate * factor / (factor - 1);
    }

    const interestWithoutExtra = regularEMI * months - principal;

    let remainingBalance = principal;
    let interestWithExtra = 0;
    let monthsWithExtra = 0;

    while (remainingBalance > 0.005 && monthsWithExtra < 1200) {
        const monthlyInterest = remainingBalance * monthlyRate;
        const amountDue = remainingBalance + monthlyInterest;
        const payment = Math.min(regularEMI + extraPayment, amountDue);

        remainingBalance = amountDue - payment;
        interestWithExtra += monthlyInterest;
        monthsWithExtra++;
    }

    const interestSaved = Math.max(
        0,
        interestWithoutExtra - interestWithExtra
    );
    const monthsSaved = Math.max(0, months - monthsWithExtra);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(amount);

    const payoffYears = Math.floor(monthsWithExtra / 12);
    const payoffMonths = monthsWithExtra % 12;

    const yearLabel = payoffYears === 1 ? "year" : "years";
    const monthLabel = payoffMonths === 1 ? "month" : "months";

    resultElement.innerText =
        "Estimated payoff: " + payoffYears + " " + yearLabel +
        " and " + payoffMonths + " " + monthLabel +
        ". Interest saved: " + formatCurrency(interestSaved);

    detailsElement.innerText =
        "Regular EMI: " + formatCurrency(regularEMI) +
        " | Time saved: " + monthsSaved + " " + monthLabel +
        " | Interest without extra payment: " +
        formatCurrency(interestWithoutExtra);
}


function clearPrepayment() {
    document.getElementById("loanBalance").value = "";
    document.getElementById("prepayRate").value = "";
    document.getElementById("remainingTenure").value = "";
    document.getElementById("extraMonthlyPayment").value = "";

    document.getElementById("prepaymentResult").innerText =
        "Your prepayment comparison will appear here.";

    document.getElementById("prepaymentDetails").innerText = "";
}
function calculateSavingsGoal() {
    const resultElement = document.getElementById("savingsGoalResult");
    const detailsElement = document.getElementById("savingsGoalDetails");

    const targetInput = document.getElementById("targetAmount").value;
    const currentInput = document.getElementById("currentSavings").value;
    const monthlyInput = document.getElementById("monthlyContribution").value;

    if (
        targetInput.trim() === "" ||
        currentInput.trim() === "" ||
        monthlyInput.trim() === ""
    ) {
        resultElement.innerText = "Please enter all savings details.";
        detailsElement.innerText = "";
        return;
    }

    const target = Number(targetInput);
    const current = Number(currentInput);
    const monthly = Number(monthlyInput);

    if (
        !Number.isFinite(target) ||
        !Number.isFinite(current) ||
        !Number.isFinite(monthly) ||
        target <= 0 ||
        current < 0 ||
        monthly <= 0
    ) {
        resultElement.innerText = "Please enter valid savings details.";
        detailsElement.innerText = "";
        return;
    }

    if (current >= target) {
        resultElement.innerText = "You have already reached your savings goal.";
        detailsElement.innerText = "";
        return;
    }

    const amountRemaining = target - current;
    const months = Math.ceil(amountRemaining / monthly);

    let duration;

    if (months < 12) {
        duration = months + (months === 1 ? " month" : " months");
    } else {
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;

        duration = years + (years === 1 ? " year" : " years");

        if (remainingMonths > 0) {
            duration += " and " + remainingMonths +
                (remainingMonths === 1 ? " month" : " months");
        }
    }

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(amount);

    resultElement.innerText =
        "Estimated time to reach your goal: " + duration + ".";

    detailsElement.innerText =
        "Amount still needed: " + formatCurrency(amountRemaining) +
        " | Monthly contribution: " + formatCurrency(monthly) +
        " | No interest or investment returns included.";
}


function clearSavingsGoal() {
    document.getElementById("targetAmount").value = "";
    document.getElementById("currentSavings").value = "";
    document.getElementById("monthlyContribution").value = "";

    document.getElementById("savingsGoalResult").innerText =
        "Your savings goal estimate will appear here.";

    document.getElementById("savingsGoalDetails").innerText = "";
}

(function setupSpendAnalyzer() {
    const expenseForm = document.getElementById("expenseForm");

    // Other pages don't have the Spend Analyzer form.
    if (!expenseForm) {
        return;
    }

    const expenseDate = document.getElementById("expenseDate");
    const expenseDescription = document.getElementById("expenseDescription");
    const expenseAmount = document.getElementById("expenseAmount");
    const expenseCategory = document.getElementById("expenseCategory");
    const expenseList = document.getElementById("expenseList");
    const expenseMessage = document.getElementById("expenseMessage");
    const clearButton = document.getElementById("clearExpensesButton");
    const exportButton = document.getElementById("exportExpensesButton");
    const monthlyBudgetInput = document.getElementById("monthlyBudget");
    const summaryMonthInput = document.getElementById("summaryMonth");
    const saveBudgetButton = document.getElementById("saveBudgetButton");
    const totalSpentElement = document.getElementById("totalSpent");
    const budgetRemainingElement = document.getElementById("budgetRemaining");
    const categoryBreakdownElement =
        document.getElementById("categoryBreakdown");

    const newCategorySection =
        document.getElementById("newCategorySection");
    const newCategoryName =
        document.getElementById("newCategoryName");
        
    const addCategoryButton =
        document.getElementById("addCategoryButton");    
    if (typeof expenseDate.showPicker === "function") {
    expenseDate.addEventListener("click", () => {
        expenseDate.showPicker();
    });
    }

        if (typeof summaryMonthInput.showPicker === "function") {
        summaryMonthInput.addEventListener("click", () => {
            summaryMonthInput.showPicker();
        });
    }
        const spendStorageKey = "moneymap-spend-analyzer";
    let savedSpendData = {};

    try {
        savedSpendData = JSON.parse(
            localStorage.getItem(spendStorageKey) || "{}"
        );
    } catch {
        savedSpendData = {};
    }

    const expenses = Array.isArray(savedSpendData.expenses)
        ? savedSpendData.expenses
        : [];

    let customCategories = Array.isArray(savedSpendData.customCategories)
        ? savedSpendData.customCategories
        : [];

    customCategories = customCategories.filter(
        (category) => typeof category === "string" && category.trim() !== ""
    );

    const addCategoryOption =
        expenseCategory.querySelector('option[value="add-category"]');

    customCategories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        expenseCategory.insertBefore(option, addCategoryOption);
    });

    const monthlyBudgets =
        savedSpendData.monthlyBudgets &&
        typeof savedSpendData.monthlyBudgets === "object" &&
        !Array.isArray(savedSpendData.monthlyBudgets)
            ? savedSpendData.monthlyBudgets
            : {};

    function getCurrentMonthKey() {
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        return `${today.getFullYear()}-${month}`;
    }

    const currentMonthKey = getCurrentMonthKey();
    summaryMonthInput.value = currentMonthKey;

    // Keep the existing budget assigned to the current month.
    if (
        typeof savedSpendData.monthlyBudget === "number" &&
        Number.isFinite(savedSpendData.monthlyBudget) &&
        !Object.prototype.hasOwnProperty.call(monthlyBudgets, currentMonthKey)
    ) {
        monthlyBudgets[currentMonthKey] = savedSpendData.monthlyBudget;
    }

    function loadBudgetForSelectedMonth() {
        const budget = monthlyBudgets[summaryMonthInput.value];

        monthlyBudgetInput.value =
            typeof budget === "number" && Number.isFinite(budget)
                ? String(budget)
                : "";
    }

    loadBudgetForSelectedMonth();

    function saveSpendData() {
        const dataToSave = {
            expenses: expenses,
            customCategories: customCategories,
            monthlyBudgets: monthlyBudgets
        };

        try {
            localStorage.setItem(spendStorageKey, JSON.stringify(dataToSave));
        } catch {
            expenseMessage.textContent =
                "The browser could not save this data.";
        }
    }

    function setTodayAsDefaultDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        expenseDate.value = `${year}-${month}-${day}`;
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(amount);
    }

            function renderSummary() {
        const selectedMonth = summaryMonthInput.value;

        const selectedMonthExpenses = expenses.filter(
            (expense) => expense.date.slice(0, 7) === selectedMonth
        );

        const total = selectedMonthExpenses.reduce(
            (sum, expense) => sum + expense.amount,
            0
        );

        totalSpentElement.textContent = formatCurrency(total);

        const budgetText = monthlyBudgetInput.value.trim();

        if (budgetText === "") {
            budgetRemainingElement.textContent = "Enter a budget";
        } else {
            budgetRemainingElement.textContent =
                formatCurrency(Number(budgetText) - total);
        }

        categoryBreakdownElement.replaceChildren();

        if (selectedMonthExpenses.length === 0) {
            const item = document.createElement("li");
            item.textContent = "No expenses for this month yet.";
            categoryBreakdownElement.appendChild(item);
            return;
        }

        const totalsByCategory = new Map();

        selectedMonthExpenses.forEach((expense) => {
            const previousTotal = totalsByCategory.get(expense.category) || 0;
            totalsByCategory.set(
                expense.category,
                previousTotal + expense.amount
            );
        });

                Array.from(totalsByCategory.entries())
            .sort((first, second) => second[1] - first[1])
            .forEach(([category, amount]) => {
                const percentage = total === 0 ? 0 : (amount / total) * 100;

                const item = document.createElement("li");
                item.className = "category-breakdown-item";

                const label = document.createElement("div");
                label.className = "category-breakdown-label";

                const categoryName = document.createElement("span");
                categoryName.textContent = category;

                const amountLabel = document.createElement("span");
                amountLabel.textContent =
                    `${formatCurrency(amount)} (${percentage.toFixed(1)}%)`;

                label.append(categoryName, amountLabel);

                const track = document.createElement("div");
                track.className = "category-bar-track";
                track.setAttribute("aria-hidden", "true");

                const fill = document.createElement("div");
                fill.className = "category-bar-fill";
                fill.style.width = `${percentage}%`;

                track.appendChild(fill);
                item.append(label, track);
                categoryBreakdownElement.appendChild(item);
            });
    }

        function renderExpenses() {
        expenseList.replaceChildren();
        renderSummary();

        const selectedExpenses = expenses
            .map((expense, index) => ({ expense, index }))
            .filter(
                ({ expense }) =>
                    expense.date.slice(0, 7) === summaryMonthInput.value
            );

        if (selectedExpenses.length === 0) {
            const emptyRow = document.createElement("tr");
            const emptyCell = document.createElement("td");

            emptyCell.colSpan = 5;
            emptyCell.textContent = "No expenses for this month yet.";
            emptyRow.appendChild(emptyCell);
            expenseList.appendChild(emptyRow);
            return;
        }

        selectedExpenses.forEach(({ expense, index }) => {
            const row = document.createElement("tr");

            [expense.date, expense.description, expense.category,
                formatCurrency(expense.amount)].forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => {
                expenses.splice(index, 1);
                saveSpendData();
                renderExpenses();
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);
            expenseList.appendChild(row);
        });
    }

    expenseForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (expenseCategory.value === "add-category") {
            newCategorySection.hidden = false;
            expenseMessage.textContent =
                "Enter the category name and click Add Category first.";
            newCategoryName.focus();
            return;
        }

        expenses.push({
            date: expenseDate.value,
            description: expenseDescription.value.trim(),
            amount: Number(expenseAmount.value),
            category: expenseCategory.value
        });
        summaryMonthInput.value = expenseDate.value.slice(0, 7);
        loadBudgetForSelectedMonth();
        saveSpendData();
        renderExpenses();
        expenseForm.reset();

        setTodayAsDefaultDate();
        expenseMessage.textContent = "Expense added.";
    });

    clearButton.addEventListener("click", () => {
        expenses.length = 0;
        saveSpendData();
        renderExpenses();
        expenseMessage.textContent = "Expenses cleared.";
    });
        exportButton.addEventListener("click", () => {
        if (expenses.length === 0) {
            expenseMessage.textContent = "There are no expenses to export.";
            return;
        }

        const rows = [
            ["Date", "Description", "Category", "Amount (INR)"],
            ...expenses.map((expense) => [
                expense.date,
                expense.description,
                expense.category,
                Number(expense.amount).toFixed(2)
            ])
        ];

        function escapeCsvField(value) {
            let text = String(value);

            if (/^[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return `"${text.replace(/"/g, '""')}"`;
        }

        const csv = rows
            .map((row) => row.map(escapeCsvField).join(","))
            .join("\r\n");

        const blob = new Blob(["\uFEFF", csv], {
            type: "text/csv;charset=utf-8"
        });

        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "moneymap-expenses-all-months.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        expenseMessage.textContent = "Expenses downloaded as a CSV file.";
    });

    saveBudgetButton.addEventListener("click", () => {
        const budgetText = monthlyBudgetInput.value.trim();
        const budget = Number(budgetText);

        if (budgetText === "" || !Number.isFinite(budget) || budget < 0) {
            expenseMessage.textContent = "Please enter a valid monthly budget.";
            return;
        }
        monthlyBudgets[summaryMonthInput.value] = budget;
        saveSpendData();
        renderSummary();
        expenseMessage.textContent = "Budget applied to the summary.";
    });
        summaryMonthInput.addEventListener("change", () => {
        loadBudgetForSelectedMonth();
        renderExpenses();
    });
        expenseCategory.addEventListener("change", () => {
        const addingCategory = expenseCategory.value === "add-category";
        newCategorySection.hidden = !addingCategory;

        if (addingCategory) {
            expenseMessage.textContent = "Enter the new category name below.";
            newCategoryName.focus();
        }
    });
        addCategoryButton.addEventListener("click", () => {
        const categoryName = newCategoryName.value.trim();

        if (categoryName === "") {
            expenseMessage.textContent = "Enter a category name first.";
            newCategoryName.focus();
            return;
        }

        const alreadyExists = Array.from(expenseCategory.options).some(
            (option) =>
                option.value.toLowerCase() === categoryName.toLowerCase()
        );

        if (alreadyExists) {
            expenseMessage.textContent = "That category already exists.";
            newCategoryName.focus();
            return;
        }

        const option = document.createElement("option");
        option.value = categoryName;
        option.textContent = categoryName;

        const addCategoryOption =
            expenseCategory.querySelector('option[value="add-category"]');
        expenseCategory.insertBefore(option, addCategoryOption);
        customCategories.push(categoryName);
        saveSpendData();
        expenseCategory.value = categoryName;
        newCategoryName.value = "";
        newCategorySection.hidden = true;
        expenseMessage.textContent =
            "Category added. Now enter the description and amount, then click Add Expense.";
    });
    setTodayAsDefaultDate();
    renderExpenses();
})();