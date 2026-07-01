#!/usr/bin/env node

/**
 * calculator.js - A Node.js CLI scientific calculator.
 *
 * Supports the following operations:
 *   Arithmetic:
 *   - Addition        (add)
 *   - Subtraction     (subtract)
 *   - Multiplication   (multiply)
 *   - Division         (divide)
 *   - Modulo           (mod)       - remainder of division
 *   - Exponentiation   (power)     - base raised to an exponent
 *
 *   Scientific (unary, radians for trig):
 *   - Square root      (sqrt)
 *   - Sine             (sin)
 *   - Cosine           (cos)
 *   - Tangent          (tan)
 *   - Arc sine         (asin)
 *   - Arc cosine       (acos)
 *   - Arc tangent      (atan)
 *   - Natural log      (ln)
 *   - Base-10 log      (log10)
 *   - Absolute value   (abs)
 *   - Exponential      (exp)
 *   - Factorial        (fact)
 *
 * Usage:
 *   node src/calculator.js <number1> <operation> <number2>
 *   node src/calculator.js <unaryOperation> <number>
 *
 * Example:
 *   node src/calculator.js 5 add 3
 *   node src/calculator.js 10 divide 2
 *   node src/calculator.js 10 mod 3
 *   node src/calculator.js 2 power 8
 *   node src/calculator.js sqrt 16
 *   node src/calculator.js cos 0
 *   node src/calculator.js ln 2.718281828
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

// Modulo: returns the remainder of a divided by b, guarding against division by zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

// Exponentiation: returns base raised to the power of exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: returns the square root of n, guarding against negative numbers
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot compute the square root of a negative number.');
  }
  return Math.sqrt(n);
}

// Sine: returns sin(n) where n is in radians
function sine(n) {
  return Math.sin(n);
}

// Cosine: returns cos(n) where n is in radians
function cosine(n) {
  return Math.cos(n);
}

// Tangent: returns tan(n) where n is in radians, guarding undefined points
function tangent(n) {
  if (Math.abs(Math.cos(n)) < 1e-12) {
    throw new Error('Tangent is undefined for this input.');
  }
  return Math.tan(n);
}

// Arc sine: inverse sine in radians, domain [-1, 1]
function arcSine(n) {
  if (n < -1 || n > 1) {
    throw new Error('asin input must be between -1 and 1.');
  }
  return Math.asin(n);
}

// Arc cosine: inverse cosine in radians, domain [-1, 1]
function arcCosine(n) {
  if (n < -1 || n > 1) {
    throw new Error('acos input must be between -1 and 1.');
  }
  return Math.acos(n);
}

// Arc tangent: inverse tangent in radians
function arcTangent(n) {
  return Math.atan(n);
}

// Natural logarithm: ln(n), domain (0, +inf)
function naturalLog(n) {
  if (n <= 0) {
    throw new Error('Natural log is only defined for positive numbers.');
  }
  return Math.log(n);
}

// Base-10 logarithm: log10(n), domain (0, +inf)
function commonLog(n) {
  if (n <= 0) {
    throw new Error('Log base 10 is only defined for positive numbers.');
  }
  return Math.log10(n);
}

// Absolute value: returns |n|
function absolute(n) {
  return Math.abs(n);
}

// Exponential: returns e^n
function exponential(n) {
  return Math.exp(n);
}

// Factorial: returns n! for non-negative integers
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Factorial is only defined for non-negative integers.');
  }

  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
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
  mod: modulo,
  modulo: modulo,
  '%': modulo,
  power: power,
  pow: power,
  '^': power,
};

// Unary operations only require a single operand
const unaryOperations = {
  sqrt: squareRoot,
  squareroot: squareRoot,
  sin: sine,
  cosine: cosine,
  cos: cosine,
  tan: tangent,
  tangent: tangent,
  asin: arcSine,
  acos: arcCosine,
  atan: arcTangent,
  ln: naturalLog,
  log: naturalLog,
  log10: commonLog,
  abs: absolute,
  exp: exponential,
  fact: factorial,
  factorial: factorial,
};

function calculate(num1, operation, num2) {
  // Square root is unary, so num2 is not required/used
  if (Object.prototype.hasOwnProperty.call(unaryOperations, operation)) {
    if (Number.isNaN(num1)) {
      throw new Error('The operand must be a valid number.');
    }
    return unaryOperations[operation](num1);
  }

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    throw new Error('Both operands must be valid numbers.');
  }

  const fn = operations[operation];
  if (!fn) {
    throw new Error(
      `Unknown operation "${operation}". Supported operations: add, subtract, multiply, divide, mod, power, sqrt, sin, cos, tan, asin, acos, atan, ln, log10, abs, exp, fact.`
    );
  }

  return fn(num1, num2);
}

function main() {
  const args = process.argv.slice(2);

  // Square root is unary: `node src/calculator.js sqrt <number>`
  if (args.length === 2 && Object.prototype.hasOwnProperty.call(unaryOperations, args[0])) {
    const [operation, rawNum] = args;
    const num = Number(rawNum);

    try {
      const result = calculate(num, operation);
      console.log(result);
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exitCode = 1;
    }
    return;
  }

  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number1> <operation> <number2>');
    console.error('       node src/calculator.js <unaryOperation> <number>');
    console.error(
      'Operations: add, subtract, multiply, divide, mod, power, sqrt, sin, cos, tan, asin, acos, atan, ln, log10, abs, exp, fact'
    );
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

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  sine,
  cosine,
  tangent,
  arcSine,
  arcCosine,
  arcTangent,
  naturalLog,
  commonLog,
  absolute,
  exponential,
  factorial,
  calculate,
};
