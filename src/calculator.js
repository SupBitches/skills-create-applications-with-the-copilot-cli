#!/usr/bin/env node

/**
 * calculator.js - A simple Node.js CLI calculator.
 *
 * Supports four basic arithmetic operations:
 *   - Addition       (add)
 *   - Subtraction     (subtract)
 *   - Multiplication  (multiply)
 *   - Division        (divide)
 *
 * Usage:
 *   node src/calculator.js <number1> <operation> <number2>
 *
 * Example:
 *   node src/calculator.js 5 add 3
 *   node src/calculator.js 10 divide 2
 */

// Addition: returns the sum of two numbers
function add(a, b) {
  return a + b;
}

// Subtraction: returns the difference between two numbers
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns the product of two numbers
function multiply(a, b) {
  return a * b;
}

// Division: returns the quotient of two numbers, guarding against division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

// Maps CLI-friendly operation names (and symbols) to their functions
const operations = {
  add: add,
  '+': add,
  subtract: subtract,
  '-': subtract,
  multiply: multiply,
  '*': multiply,
  'x': multiply,
  divide: divide,
  '/': divide,
};

function calculate(num1, operation, num2) {
  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    throw new Error('Both operands must be valid numbers.');
  }

  const fn = operations[operation];
  if (!fn) {
    throw new Error(
      `Unknown operation "${operation}". Supported operations: add, subtract, multiply, divide.`
    );
  }

  return fn(num1, num2);
}

function main() {
  const args = process.argv.slice(2);

  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number1> <operation> <number2>');
    console.error('Operations: add, subtract, multiply, divide');
    process.exitCode = 1;
    return;
  }

  const [rawNum1, operation, rawNum2] = args;
  const num1 = Number(rawNum1);
  const num2 = Number(rawNum2);

  try {
    const result = calculate(num1, operation, num2);
    console.log(result);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

// Only run the CLI entry point when executed directly (not when imported/required)
if (require.main === module) {
  main();
}

module.exports = { add, subtract, multiply, divide, calculate };
