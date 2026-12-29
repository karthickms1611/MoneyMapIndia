import unittest
import math

def monthly_balance(salary, expenses, emi):
    return salary - expenses - emi


class MonthlyBalanceTests(unittest.TestCase):

    def test_positive_balance(self):
        self.assertEqual(monthly_balance(50000, 20000, 10000), 20000)

    def test_zero_balance(self):
        self.assertEqual(monthly_balance(30000, 20000, 10000), 0)

    def test_negative_balance(self):
        self.assertEqual(monthly_balance(30000, 20000, 15000), -5000)

def monthly_emi(principal, annual_rate, years):
    monthly_rate = annual_rate / 12 / 100
    months = years * 12

    if monthly_rate == 0:
        return principal / months

    factor = (1 + monthly_rate) ** months
    return principal * monthly_rate * factor / (factor - 1)


class EMICalculatorTests(unittest.TestCase):

    def test_zero_interest(self):
        self.assertEqual(monthly_emi(120000, 0, 1), 10000)

    def test_standard_loan(self):
        self.assertAlmostEqual(
            monthly_emi(100000, 9, 2),
            4568.47,
            delta=0.01
        )

def prepayment_summary(principal, annual_rate, years, extra_payment):
    months = round(years * 12)
    monthly_rate = annual_rate / 12 / 100

    if monthly_rate == 0:
        regular_emi = principal / months
    else:
        factor = (1 + monthly_rate) ** months
        regular_emi = principal * monthly_rate * factor / (factor - 1)

    interest_without_extra = regular_emi * months - principal

    balance = principal
    interest_with_extra = 0
    payoff_months = 0

    while balance > 0.005 and payoff_months < 1200:
        monthly_interest = balance * monthly_rate
        amount_due = balance + monthly_interest
        payment = min(regular_emi + extra_payment, amount_due)

        balance = amount_due - payment
        interest_with_extra += monthly_interest
        payoff_months += 1

    interest_saved = max(0, interest_without_extra - interest_with_extra)
    months_saved = max(0, months - payoff_months)

    return regular_emi, payoff_months, interest_saved, months_saved


class PrepaymentCalculatorTests(unittest.TestCase):

    def test_zero_interest_prepayment(self):
        emi, payoff_months, interest_saved, months_saved = (
            prepayment_summary(120000, 0, 1, 2000)
        )
        self.assertEqual(emi, 10000)
        self.assertEqual(payoff_months, 10)
        self.assertEqual(interest_saved, 0)
        self.assertEqual(months_saved, 2)

    def test_prepayment_with_interest(self):
        emi, payoff_months, interest_saved, months_saved = (
            prepayment_summary(120000, 12, 1, 2000)
        )
        self.assertAlmostEqual(emi, 10661.85, delta=0.01)
        self.assertEqual(payoff_months, 11)
        self.assertAlmostEqual(interest_saved, 1239.23, delta=0.01)
        self.assertEqual(months_saved, 1)

    def test_no_extra_payment(self):
        _, payoff_months, interest_saved, months_saved = (
            prepayment_summary(120000, 12, 1, 0)
        )
        self.assertEqual(payoff_months, 12)
        self.assertAlmostEqual(interest_saved, 0, delta=0.01)
        self.assertEqual(months_saved, 0)
def savings_goal_months(target, current, monthly):
    if current >= target:
        return 0

    return math.ceil((target - current) / monthly)


class SavingsGoalTests(unittest.TestCase):

    def test_goal_reached_in_exact_months(self):
        self.assertEqual(savings_goal_months(120000, 20000, 10000), 10)

    def test_rounds_up_to_a_full_month(self):
        self.assertEqual(savings_goal_months(120000, 20000, 15000), 7)

    def test_goal_already_reached(self):
        self.assertEqual(savings_goal_months(120000, 120000, 10000), 0)                
if __name__ == "__main__":
    unittest.main()