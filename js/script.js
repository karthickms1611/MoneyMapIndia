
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
    const saveExpenseButton =
    document.getElementById("saveExpenseButton");
    const cancelEditButton =
    document.getElementById("cancelEditButton");
    const deleteExpenseMessage =
    document.getElementById("deleteExpenseMessage");
    const deleteExpenseDialog =
    document.getElementById("deleteExpenseDialog");
    const deleteExpenseDialogMessage =
    document.getElementById("deleteExpenseDialogMessage");
    const cancelDeleteButton =
    document.getElementById("cancelDeleteButton");
    const confirmDeleteButton =
    document.getElementById("confirmDeleteButton");
    const clearButton = document.getElementById("clearExpensesButton");
    const clearExpensesDialog =
    document.getElementById("clearExpensesDialog");
    const cancelClearExpensesButton =
    document.getElementById("cancelClearExpensesButton");
    const confirmClearExpensesButton =
    document.getElementById("confirmClearExpensesButton");
    const deleteSavedReportDialog =
    document.getElementById("deleteSavedReportDialog");
    const deleteSavedReportDialogMessage =
        document.getElementById("deleteSavedReportDialogMessage");
    const cancelDeleteSavedReportButton =
        document.getElementById("cancelDeleteSavedReportButton");
    const confirmDeleteSavedReportButton =
    document.getElementById("confirmDeleteSavedReportButton");
    const exportButton = document.getElementById("exportExpensesButton");
    const csvExportMessage =
    document.getElementById("csvExportMessage");
    const monthlyReportButton =
    document.getElementById("exportMonthlyReportButton");
    const monthlyReportMessage =
    document.getElementById("monthlyReportMessage");
    const customReportStartInput =
    document.getElementById("customReportStart");
    const customReportEndInput =
    document.getElementById("customReportEnd");
    const customReportButton =
    document.getElementById("exportCustomReportButton");
    const customReportMessage =
    document.getElementById("customReportMessage");
    const monthlyReportNameInput =
    document.getElementById("monthlyReportName");
    const saveMonthlyReportButton =
        document.getElementById("saveMonthlyReportButton");
    const saveMonthlyReportMessage =
        document.getElementById("saveMonthlyReportMessage");

    const dateRangeReportNameInput =
        document.getElementById("dateRangeReportName");
    const saveDateRangeReportButton =
        document.getElementById("saveDateRangeReportButton");
    const saveDateRangeReportMessage =
        document.getElementById("saveDateRangeReportMessage");

    const savedReportsList =
        document.getElementById("savedReportsList");
    const savedReportMessage =
    document.getElementById("savedReportMessage");    
    const savedReportDetails =
        document.getElementById("savedReportDetails");
    function showStatus(messageElement, text, type = "info") {
    messageElement.textContent = text;
    messageElement.classList.remove("message-success", "message-info");

        if (text !== "") {
            messageElement.classList.add(
                type === "success" ? "message-success" : "message-info"
            );
        }
    }
    const clearExpensesMessage =
    document.getElementById("clearExpensesMessage");
    const monthlyBudgetInput = document.getElementById("monthlyBudget");
    const summaryMonthInput = document.getElementById("summaryMonth");
    const saveBudgetButton = document.getElementById("saveBudgetButton");
    const budgetMessage = document.getElementById("budgetMessage");
    const categoryMessage = document.getElementById("categoryMessage");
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
    
        const spendViewButtons =
        document.querySelectorAll("[data-spend-view]");

    const spendViewPanelIds = [
        "monthlySummaryPanel",
        "categoryBreakdownPanel",
        "expenseListPanel",
        "customReportPanel",
        "savedReportsPanel"
    ];

    function showSpendView(selectedPanelId) {
        spendViewPanelIds.forEach((panelId) => {
            const panel = document.getElementById(panelId);

            if (panel) {
                panel.hidden = panelId !== selectedPanelId;
            }
        });

        spendViewButtons.forEach((button) => {
            const isSelected =
                button.dataset.spendView === selectedPanelId;

            button.setAttribute("aria-pressed", String(isSelected));
        });
    }

    spendViewButtons.forEach((button) => {
        button.addEventListener("click", () => {
            showSpendView(button.dataset.spendView);
        });
    });

    showSpendView("monthlySummaryPanel");    
        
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
    const savedReports = Array.isArray(savedSpendData.savedReports)
        ? savedSpendData.savedReports
        : [];
    let savedReportIdToDelete = null;    
    let editingExpenseIndex = null; 
    let expenseIndexToDelete = null;   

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
            monthlyBudgets: monthlyBudgets,
            savedReports: savedReports
        };

        try {
            localStorage.setItem(spendStorageKey, JSON.stringify(dataToSave));
        } catch {
            showStatus(expenseMessage, "The browser could not save this data.", "info");
        }
    }
    function renderSavedReports() {
    savedReportsList.replaceChildren();

    if (savedReports.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No reports saved yet.";
        savedReportsList.appendChild(emptyMessage);
        return;
    }

    savedReports.forEach((report) => {
        const reportItem = document.createElement("article");
        const reportTitle = document.createElement("h3");
        const reportInfo = document.createElement("p");
        const openButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        reportTitle.textContent = report.name;
        reportInfo.textContent =
            `${report.type === "monthly" ? "Monthly report" : "Date range report"} — ${report.period}`;

        openButton.type = "button";
        openButton.textContent = "Open report";
        openButton.addEventListener("click", () => {
            showSavedReportDetails(report);
        });

        deleteButton.type = "button";
        deleteButton.textContent = "Delete report";
        deleteButton.addEventListener("click", () => {
            showStatus(savedReportMessage, "", "info")
            savedReportIdToDelete = report.id;
            deleteSavedReportDialogMessage.textContent = report.name;
            deleteSavedReportDialog.showModal();
        });

        reportItem.append(
            reportTitle,
            reportInfo,
            openButton,
            deleteButton
        );
        savedReportsList.appendChild(reportItem);
    });
}

cancelDeleteSavedReportButton.addEventListener("click", () => {
    savedReportIdToDelete = null;
    deleteSavedReportDialog.close();
});

confirmDeleteSavedReportButton.addEventListener("click", () => {
    showStatus(savedReportMessage, "", "info");
    if (savedReportIdToDelete === null) {
        deleteSavedReportDialog.close();
        return;
    }

    const reportIndex = savedReports.findIndex(
        (report) => report.id === savedReportIdToDelete
    );

    if (reportIndex !== -1) {
        savedReports.splice(reportIndex, 1);
        saveSpendData();
        renderSavedReports();
        showStatus(savedReportMessage, "Saved report deleted.", "success");
    }

    savedReportIdToDelete = null;
    savedReportDetails.replaceChildren();
    savedReportDetails.hidden = true;
    deleteSavedReportDialog.close();
});

function showSavedReportDetails(report) {
    savedReportDetails.replaceChildren();
    savedReportDetails.hidden = false;

    const heading = document.createElement("h3");
    heading.textContent = report.name;

    const period = document.createElement("p");
    period.textContent = `Period: ${report.period}`;

    const total = document.createElement("p");
    total.textContent = `Total spent: ${formatCurrency(report.totalSpent)}`;

    const categoryHeading = document.createElement("h4");
    categoryHeading.textContent = "Spending by Category";

    const categoryList = document.createElement("ul");
    const totalsByCategory = new Map();

    report.expenses.forEach((expense) => {
        const previousTotal = totalsByCategory.get(expense.category) || 0;
        totalsByCategory.set(
            expense.category,
            previousTotal + Number(expense.amount)
        );
    });

    totalsByCategory.forEach((amount, category) => {
        const item = document.createElement("li");
        item.textContent = `${category}: ${formatCurrency(amount)}`;
        categoryList.appendChild(item);
    });

    const expenseHeading = document.createElement("h4");
    expenseHeading.textContent = "Expenses";

    const table = document.createElement("table");
    const headerRow = document.createElement("tr");

    ["Date", "Description", "Category", "Amount"].forEach((label) => {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });

    const tableHead = document.createElement("thead");
    tableHead.appendChild(headerRow);

    const tableBody = document.createElement("tbody");

    report.expenses.forEach((expense) => {
        const row = document.createElement("tr");

        [
            expense.date,
            expense.description,
            expense.category,
            formatCurrency(Number(expense.amount))
        ].forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    table.append(tableHead, tableBody);

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "Close report";
    closeButton.addEventListener("click", () => {
        savedReportDetails.hidden = true;
        savedReportDetails.replaceChildren();
    });

    savedReportDetails.append(
        heading,
        period,
        total,
        categoryHeading,
        categoryList,
        expenseHeading,
        table,
        closeButton
    );
}
    renderSavedReports();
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

const editButton = document.createElement("button");
editButton.type = "button";
editButton.className = "expense-action-button";
editButton.textContent = "✏️";
editButton.title = "Edit expense";
editButton.setAttribute(
    "aria-label",
    `Edit expense: ${expense.description}`
);

editButton.addEventListener("click", () => {
    editingExpenseIndex = index;
    expenseDate.value = expense.date;
    expenseDescription.value = expense.description;
    expenseAmount.value = expense.amount;
    expenseCategory.value = expense.category;

    saveExpenseButton.textContent = "Save Changes";
    cancelEditButton.hidden = false;

    showStatus(
        expenseMessage,
        "Editing this expense. Change the fields above, then click Save Changes.",
        "info"
    );

    document.getElementById("addExpenseHeading").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

const deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.className = "expense-action-button";
deleteButton.textContent = "🗑️";
deleteButton.title = "Delete expense";
deleteButton.setAttribute(
    "aria-label",
    `Delete expense: ${expense.description}`
);

deleteButton.addEventListener("click", () => {
    expenseIndexToDelete = index;
    deleteExpenseDialogMessage.textContent =
        `${expense.description} — ${formatCurrency(expense.amount)}`;
    deleteExpenseDialog.showModal();
});

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);
        expenseList.appendChild(row);
            });
    }
    cancelDeleteButton.addEventListener("click", () => {
    expenseIndexToDelete = null;
    deleteExpenseDialog.close();
});

confirmDeleteButton.addEventListener("click", () => {
    if (expenseIndexToDelete === null) {
        deleteExpenseDialog.close();
        return;
    }

    const indexToDelete = expenseIndexToDelete;
    expenseIndexToDelete = null;
    deleteExpenseDialog.close();

    if (editingExpenseIndex !== null) {
        editingExpenseIndex = null;
        expenseForm.reset();
        saveExpenseButton.textContent = "Add Expense";
        cancelEditButton.hidden = true;
        setTodayAsDefaultDate();
        showStatus(expenseMessage, "", "info");
    }

    expenses.splice(indexToDelete, 1);
    saveSpendData();
    renderExpenses();

    showStatus(deleteExpenseMessage, "Expense deleted.", "success");
});
    expenseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (expenseCategory.value === "add-category") {
        newCategorySection.hidden = false;
        showStatus(
            categoryMessage,
            "Enter the category name and click Add Category first.",
            "info"
        );
        newCategoryName.focus();
        return;
    }

    const expenseDetails = {
        date: expenseDate.value,
        description: expenseDescription.value.trim(),
        amount: Number(expenseAmount.value),
        category: expenseCategory.value
    };

    const isEditing = editingExpenseIndex !== null;

    if (isEditing) {
        expenses[editingExpenseIndex] = expenseDetails;
    } else {
        expenses.push(expenseDetails);
    }

    summaryMonthInput.value = expenseDate.value.slice(0, 7);
    loadBudgetForSelectedMonth();
    saveSpendData();
    renderExpenses();
    expenseForm.reset();

    editingExpenseIndex = null;
    saveExpenseButton.textContent = "Add Expense";
    cancelEditButton.hidden = true;
    setTodayAsDefaultDate();

    const message = isEditing
        ? "Expense updated."
        : "Expense added. Click ‘Expense List’ to view it.";

    showStatus(expenseMessage, message, "success");
});
    cancelEditButton.addEventListener("click", () => {
    editingExpenseIndex = null;
    expenseForm.reset();
    saveExpenseButton.textContent = "Add Expense";
    cancelEditButton.hidden = true;
    setTodayAsDefaultDate();
    showStatus(expenseMessage, "", "info");
});
    cancelClearExpensesButton.addEventListener("click", () => {
    clearExpensesDialog.close();
});

    confirmClearExpensesButton.addEventListener("click", () => {
    clearExpensesDialog.close();

    expenses.length = 0;
    editingExpenseIndex = null;
    expenseForm.reset();
    saveExpenseButton.textContent = "Add Expense";
    cancelEditButton.hidden = true;
    setTodayAsDefaultDate();
    saveSpendData();
    renderExpenses();

    showStatus(expenseMessage, "", "info");
    showStatus(clearExpensesMessage, "Expenses cleared.", "success");
});
    clearButton.addEventListener("click", () => {
    clearExpensesDialog.showModal();
});
        exportButton.addEventListener("click", () => {
            showStatus(csvExportMessage, "", "info");
            if (expenses.length === 0) {
                showStatus(csvExportMessage, "There are no expenses to export.", "info");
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
        showStatus(csvExportMessage, "Expenses downloaded as a CSV file.", "success");
    });

        monthlyReportButton.addEventListener("click", () => {
        const selectedMonth = summaryMonthInput.value;
        showStatus(monthlyReportMessage, "", "info");    
        if (!selectedMonth) {
            showStatus(monthlyReportMessage, "Please choose a month first.", "info");
            return;
        }

        const monthExpenses = expenses.filter(
            (expense) => expense.date.slice(0, 7) === selectedMonth
        );

        if (monthExpenses.length === 0) {
            showStatus(
            monthlyReportMessage,
            "No expenses found for this month. Please add an expense for this month, then try downloading the report.",
            "info");
            return;
        }

        const totalSpent = monthExpenses.reduce(
            (total, expense) => total + Number(expense.amount),
            0
        );
        const budget = monthlyBudgets[selectedMonth] ?? 0;

        const totalsByCategory = new Map();
        monthExpenses.forEach((expense) => {
            const previousTotal = totalsByCategory.get(expense.category) || 0;
            totalsByCategory.set(
                expense.category,
                previousTotal + Number(expense.amount)
            );
        });

        const rows = [
            ["MoneyMap India - Monthly Spend Report"],
            ["Month", selectedMonth],
            ["Total spent (INR)", totalSpent.toFixed(2)],
            ["Budget (INR)", Number(budget).toFixed(2)],
            ["Budget remaining (INR)", (budget - totalSpent).toFixed(2)],
            [],
            ["Spending by Category"],
            ["Category", "Amount (INR)"],
            ...Array.from(totalsByCategory, ([category, amount]) => [
                category,
                amount.toFixed(2)
            ]),
            [],
            ["Expenses"],
            ["Date", "Description", "Category", "Amount (INR)"],
            ...monthExpenses.map((expense) => [
                expense.date,
                expense.description,
                expense.category,
                Number(expense.amount).toFixed(2)
            ])
        ];

        const csv = rows
            .map((row) =>
                row.map((value) => {
                    let text = String(value ?? "");

                    if (/^[=+\-@]/.test(text)) {
                        text = "'" + text;
                    }

                    return `"${text.replace(/"/g, '""')}"`;
                }).join(",")
            )
            .join("\r\n");

        const blob = new Blob(["\uFEFF", csv], {
            type: "text/csv;charset=utf-8"
        });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download = `moneymap-monthly-report-${selectedMonth}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        showStatus(monthlyReportMessage, "Monthly report downloaded as a CSV file.", "success");
    });
        saveMonthlyReportButton.addEventListener("click", () => {
    showStatus(saveMonthlyReportMessage, "", "info");

    const selectedMonth = summaryMonthInput.value;
    const reportName = monthlyReportNameInput.value.trim();

    if (!selectedMonth) {
        showStatus(saveMonthlyReportMessage, "Please choose a month first.", "info");
        return;
    }

    if (!reportName) {
        showStatus(saveMonthlyReportMessage, "Please enter a name for this report.", "info");
        monthlyReportNameInput.focus();
        return;
    }

    const monthExpenses = expenses.filter(
        (expense) => expense.date.slice(0, 7) === selectedMonth
    );

    if (monthExpenses.length === 0) {
        showStatus(
            saveMonthlyReportMessage,
            "There are no expenses for this month to save.",
            "info"
        );
        return;
    }

    const totalSpent = monthExpenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    savedReports.push({
        id: `${Date.now()}`,
        name: reportName,
        type: "monthly",
        period: selectedMonth,
        createdAt: new Date().toISOString(),
        totalSpent: totalSpent,
        budget: monthlyBudgets[selectedMonth] ?? 0,
        expenses: monthExpenses.map((expense) => ({ ...expense }))
    });

        saveSpendData();
        renderSavedReports();
        monthlyReportNameInput.value = "";

        showStatus(
        saveMonthlyReportMessage,
        "Monthly report saved. Open Saved Reports to see it.",
        "success"
    );
});
        customReportButton.addEventListener("click", () => {
        const startDate = customReportStartInput.value;
        const endDate = customReportEndInput.value;
        showStatus(customReportMessage, "", "info");    
        if (!startDate || !endDate) {
            showStatus(customReportMessage, "Please choose both a start date and an end date.", "info");
            return;
        }

        if (startDate > endDate) {
            showStatus(customReportMessage, "The start date must be on or before the end date.", "info");
            return;
        }

        const periodExpenses = expenses
        .filter(
        (expense) =>
            expense.date >= startDate && expense.date <= endDate
        )
        .sort((first, second) => first.date.localeCompare(second.date));

        if (periodExpenses.length === 0) {
            showStatus(customReportMessage, "There are no expenses in the selected date range.", "info");
            return;
        }

        const totalSpent = periodExpenses.reduce(
            (total, expense) => total + Number(expense.amount),
            0
        );

        const totalsByCategory = new Map();
        periodExpenses.forEach((expense) => {
            const previousTotal = totalsByCategory.get(expense.category) || 0;
            totalsByCategory.set(
                expense.category,
                previousTotal + Number(expense.amount)
            );
        });

        const rows = [
            ["MoneyMap India - Date Range Spend Report"],
            ["Start date", startDate],
            ["End date", endDate],
            ["Total spent (INR)", totalSpent.toFixed(2)],
            [],
            ["Spending by Category"],
            ["Category", "Amount (INR)"],
            ...Array.from(totalsByCategory, ([category, amount]) => [
                category,
                amount.toFixed(2)
            ]),
            [],
            ["Expenses"],
            ["Date", "Description", "Category", "Amount (INR)"],
            ...periodExpenses.map((expense) => [
                expense.date,
                expense.description,
                expense.category,
                Number(expense.amount).toFixed(2)
            ])
        ];

        const csv = rows
            .map((row) =>
                row.map((value) => {
                    let text = String(value ?? "");

                    if (/^[=+\-@]/.test(text)) {
                        text = "'" + text;
                    }

                    return `"${text.replace(/"/g, '""')}"`;
                }).join(",")
            )
            .join("\r\n");

        const blob = new Blob(["\uFEFF", csv], {
            type: "text/csv;charset=utf-8"
        });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download =
            `moneymap-date-range-report-${startDate}-to-${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        showStatus(customReportMessage, "Date range report downloaded as a CSV file.", "success");
    });
        saveDateRangeReportButton.addEventListener("click", () => {
    showStatus(saveDateRangeReportMessage, "", "info");

    const startDate = customReportStartInput.value;
    const endDate = customReportEndInput.value;
    const reportName = dateRangeReportNameInput.value.trim();

    if (!startDate || !endDate) {
        showStatus(
            saveDateRangeReportMessage,
            "Please choose both a start date and an end date.",
            "info"
        );
        return;
    }

    if (startDate > endDate) {
        showStatus(
            saveDateRangeReportMessage,
            "The start date must be on or before the end date.",
            "info"
        );
        return;
    }

    if (!reportName) {
        showStatus(
            saveDateRangeReportMessage,
            "Please enter a name for this report.",
            "info"
        );
        dateRangeReportNameInput.focus();
        return;
    }

    const periodExpenses = expenses
        .filter(
            (expense) =>
                expense.date >= startDate && expense.date <= endDate
        )
        .sort((first, second) => first.date.localeCompare(second.date));

    if (periodExpenses.length === 0) {
        showStatus(
            saveDateRangeReportMessage,
            "There are no expenses in this date range to save.",
            "info"
        );
        return;
    }

    const totalSpent = periodExpenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    savedReports.push({
        id: `${Date.now()}`,
        name: reportName,
        type: "date-range",
        period: `${startDate} to ${endDate}`,
        createdAt: new Date().toISOString(),
        totalSpent: totalSpent,
        expenses: periodExpenses.map((expense) => ({ ...expense }))
    });

        saveSpendData();
        renderSavedReports();
        dateRangeReportNameInput.value = "";

        showStatus(
        saveDateRangeReportMessage,
        "Date range report saved. Open Saved Reports to see it.",
        "success"
    );
});
        saveBudgetButton.addEventListener("click", () => {
        const budgetText = monthlyBudgetInput.value.trim();
        const budget = Number(budgetText);

        if (budgetText === "" || !Number.isFinite(budget) || budget < 0) {
            showStatus(budgetMessage, "Please enter a valid monthly budget.", "info");
            return;
        }
        monthlyBudgets[summaryMonthInput.value] = budget;
        saveSpendData();
        renderSummary();
        showStatus(budgetMessage, "Budget applied to the summary.", "success");
    });
        summaryMonthInput.addEventListener("change", () => {
        loadBudgetForSelectedMonth();
        renderExpenses();
    });
        expenseCategory.addEventListener("change", () => {
        const addingCategory = expenseCategory.value === "add-category";
        newCategorySection.hidden = !addingCategory;

        if (addingCategory) {
            showStatus(
            categoryMessage,
            "Enter the new category name in the box above, then click Add Category.",
            "info");
            newCategoryName.focus();
        }
    });
        addCategoryButton.addEventListener("click", () => {
        const categoryName = newCategoryName.value.trim();

        if (categoryName === "") {
            showStatus(categoryMessage, "Enter a category name first.", "info");
            newCategoryName.focus();
            return;
        }

        const alreadyExists = Array.from(expenseCategory.options).some(
            (option) =>
                option.value.toLowerCase() === categoryName.toLowerCase()
        );

        if (alreadyExists) {
            showStatus(categoryMessage, "That category already exists.", "info");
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
        showStatus(
        categoryMessage,
        "Category added. Now enter the description and amount, then click Add Expense.",
        "success");
    });
    setTodayAsDefaultDate();
    renderExpenses();
})();