
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React and JavaScript.

## Features

- Enter loan amount, annual interest rate, and loan tenure.
- Calculate monthly EMI using the standard EMI formula.
- Display total interest payable.
- Input validation for empty, negative, and invalid values.
- Supports zero-interest calculations.
- Responsive user interface.

## Tech Stack

- React.js
- JavaScript
- CSS
- Vite

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Start the development server:

   npm run dev

## EMI Formula

EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]

Where:
- P = Principal loan amount
- r = Monthly interest rate
- n = Number of monthly installments

For zero interest, EMI = P / n.

## Author

Siva Nageswari Putta
