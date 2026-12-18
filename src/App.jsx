
import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");


const handleInputChange = (setter) => (event) => {
  setter(event.target.value);
  setError("");
  setEmi(null);
  setTotalInterest(null);
};


  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    // Validate inputs
    if (!loanAmount || !interestRate || !tenure) {
      setError("Please fill in all fields.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    if (principal <= 0 || annualRate < 0 || years <= 0) {
      setError("Please enter valid positive values. Interest rate can be zero.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years)
    ) {
      setError("Please enter valid numbers.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    let monthlyEMI;

    // Handle zero interest separately
    if (monthlyRate === 0) {
      monthlyEMI = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);

      monthlyEMI =
        (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = monthlyEMI * months;
    const interest = totalPayment - principal;

    setEmi(monthlyEMI);
    setTotalInterest(interest);
    setError("");
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="app-container">
      <div className="calculator-card">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Calculate your monthly loan payments
        </p>

        <div className="input-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter loan amount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter interest rate"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter tenure in years"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>

        <button
          className="calculate-btn"
          onClick={calculateEMI}
        >
          Calculate EMI
        </button>

        {error && <p className="error-message">{error}</p>}

        {emi !== null && (
          <div className="result-container">
            <h2>Calculation Results</h2>

            <div className="result-item">
              <span>Monthly EMI</span>
              <strong>{formatCurrency(emi)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatCurrency(totalInterest)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
