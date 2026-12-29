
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