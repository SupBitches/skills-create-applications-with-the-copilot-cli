/**
 * Unit tests for calculator.js
 *
 * Covers the four basic arithmetic operations (addition, subtraction,
 * multiplication, division), the calculate() dispatcher, and edge cases
 * such as division by zero and invalid input.
 */

const {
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
} = require('../calculator');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

describe('add', () => {
  test('2 + 3 = 5 (example from calc-basic-operations.png)', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds two positive numbers', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('adds negative numbers', () => {
    expect(add(-5, -7)).toBe(-12);
  });

  test('adds a positive and a negative number', () => {
    expect(add(10, -4)).toBe(6);
  });

  test('adds decimals', () => {
    expect(add(1.5, 2.25)).toBeCloseTo(3.75);
  });

  test('adding zero returns the other operand', () => {
    expect(add(0, 5)).toBe(5);
  });
});

describe('subtract', () => {
  test('10 - 4 = 6 (example from calc-basic-operations.png)', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('subtracts two positive numbers', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('result can be negative', () => {
    expect(subtract(3, 5)).toBe(-2);
  });

  test('subtracts negative numbers', () => {
    expect(subtract(-5, -3)).toBe(-2);
  });

  test('subtracts decimals', () => {
    expect(subtract(5.5, 2.25)).toBeCloseTo(3.25);
  });
});

describe('multiply', () => {
  test('45 * 2 = 90 (example from calc-basic-operations.png)', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('multiplies two positive numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test('multiplying by zero returns zero', () => {
    expect(multiply(100, 0)).toBe(0);
  });

  test('multiplies negative numbers', () => {
    expect(multiply(-2, -3)).toBe(6);
  });

  test('multiplies a positive and a negative number', () => {
    expect(multiply(-2, 3)).toBe(-6);
  });

  test('multiplies decimals', () => {
    expect(multiply(1.5, 2)).toBeCloseTo(3);
  });
});

describe('divide', () => {
  test('20 / 5 = 4 (example from calc-basic-operations.png)', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('divides two positive numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('divides negative numbers', () => {
    expect(divide(-10, -2)).toBe(5);
  });

  test('divides a positive and a negative number', () => {
    expect(divide(10, -2)).toBe(-5);
  });

  test('divides decimals', () => {
    expect(divide(5, 2)).toBe(2.5);
  });

  test('dividing zero by a number returns zero', () => {
    expect(divide(0, 5)).toBe(0);
  });

  test('throws an error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero is not allowed.');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1 (example from calc-extended-operations.png)', () => {
    expect(modulo(5, 2)).toBe(1);
  });

  test('returns 0 when a is evenly divisible by b', () => {
    expect(modulo(10, 5)).toBe(0);
  });

  test('supports negative operands', () => {
    expect(modulo(-7, 3)).toBe(-1);
  });

  test('supports decimal operands', () => {
    expect(modulo(5.5, 2)).toBeCloseTo(1.5);
  });

  test('throws an error when modulo by zero', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed.');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8 (example from calc-extended-operations.png)', () => {
    expect(power(2, 3)).toBe(8);
  });

  test('raises a number to the power of zero', () => {
    expect(power(5, 0)).toBe(1);
  });

  test('supports negative exponents', () => {
    expect(power(2, -1)).toBeCloseTo(0.5);
  });

  test('supports negative bases', () => {
    expect(power(-2, 2)).toBe(4);
  });

  test('supports decimal bases and exponents', () => {
    expect(power(2.5, 2)).toBeCloseTo(6.25);
  });
});

describe('squareRoot', () => {
  test('√16 = 4 (example from calc-extended-operations.png)', () => {
    expect(squareRoot(16)).toBe(4);
  });

  test('square root of 0 is 0', () => {
    expect(squareRoot(0)).toBe(0);
  });

  test('square root of a non-perfect square', () => {
    expect(squareRoot(2)).toBeCloseTo(1.4142135623730951);
  });

  test('throws an error for negative numbers', () => {
    expect(() => squareRoot(-4)).toThrow(
      'Cannot compute the square root of a negative number.'
    );
  });
});

describe('sine', () => {
  test('sin(0) = 0', () => {
    expect(sine(0)).toBeCloseTo(0);
  });

  test('sin(PI/2) = 1', () => {
    expect(sine(Math.PI / 2)).toBeCloseTo(1);
  });
});

describe('cosine', () => {
  test('cos(0) = 1', () => {
    expect(cosine(0)).toBeCloseTo(1);
  });

  test('cos(PI) = -1', () => {
    expect(cosine(Math.PI)).toBeCloseTo(-1);
  });
});

describe('tangent', () => {
  test('tan(0) = 0', () => {
    expect(tangent(0)).toBeCloseTo(0);
  });

  test('tan(PI/4) = 1', () => {
    expect(tangent(Math.PI / 4)).toBeCloseTo(1);
  });

  test('throws for undefined tangent points', () => {
    expect(() => tangent(Math.PI / 2)).toThrow('Tangent is undefined for this input.');
  });
});

describe('inverse trig functions', () => {
  test('asin(1) = PI/2', () => {
    expect(arcSine(1)).toBeCloseTo(Math.PI / 2);
  });

  test('acos(1) = 0', () => {
    expect(arcCosine(1)).toBeCloseTo(0);
  });

  test('atan(1) = PI/4', () => {
    expect(arcTangent(1)).toBeCloseTo(Math.PI / 4);
  });

  test('asin throws outside domain', () => {
    expect(() => arcSine(2)).toThrow('asin input must be between -1 and 1.');
  });

  test('acos throws outside domain', () => {
    expect(() => arcCosine(-2)).toThrow('acos input must be between -1 and 1.');
  });
});

describe('logarithmic/exponential operations', () => {
  test('ln(e) = 1', () => {
    expect(naturalLog(Math.E)).toBeCloseTo(1);
  });

  test('log10(1000) = 3', () => {
    expect(commonLog(1000)).toBeCloseTo(3);
  });

  test('exp(1) = e', () => {
    expect(exponential(1)).toBeCloseTo(Math.E);
  });

  test('ln throws for non-positive input', () => {
    expect(() => naturalLog(0)).toThrow(
      'Natural log is only defined for positive numbers.'
    );
  });

  test('log10 throws for non-positive input', () => {
    expect(() => commonLog(-10)).toThrow(
      'Log base 10 is only defined for positive numbers.'
    );
  });
});

describe('absolute', () => {
  test('abs(-42) = 42', () => {
    expect(absolute(-42)).toBe(42);
  });
});

describe('factorial', () => {
  test('0! = 1', () => {
    expect(factorial(0)).toBe(1);
  });

  test('5! = 120', () => {
    expect(factorial(5)).toBe(120);
  });

  test('throws for negative numbers', () => {
    expect(() => factorial(-1)).toThrow(
      'Factorial is only defined for non-negative integers.'
    );
  });

  test('throws for decimals', () => {
    expect(() => factorial(1.5)).toThrow(
      'Factorial is only defined for non-negative integers.'
    );
  });
});

describe('calculate (dispatcher)', () => {
  test.each([
    ['add', 2, 3, 5],
    ['+', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['-', 10, 4, 6],
    ['multiply', 45, 2, 90],
    ['*', 45, 2, 90],
    ['x', 45, 2, 90],
    ['divide', 20, 5, 4],
    ['/', 20, 5, 4],
    ['mod', 5, 2, 1],
    ['modulo', 5, 2, 1],
    ['%', 5, 2, 1],
    ['power', 2, 3, 8],
    ['pow', 2, 3, 8],
    ['^', 2, 3, 8],
    ['sin', Math.PI / 2, undefined, 1],
    ['cos', 0, undefined, 1],
    ['tan', Math.PI / 4, undefined, 1],
    ['asin', 1, undefined, Math.PI / 2],
    ['acos', 1, undefined, 0],
    ['atan', 1, undefined, Math.PI / 4],
    ['ln', Math.E, undefined, 1],
    ['log10', 1000, undefined, 3],
    ['abs', -4, undefined, 4],
    ['exp', 1, undefined, Math.E],
    ['fact', 5, undefined, 120],
  ])('calculate(%p, "%s", %p) => %p', (operation, a, b, expected) => {
    expect(calculate(a, operation, b)).toBeCloseTo(expected);
  });

  test('calculate("sqrt", 16) => 4 (unary operation)', () => {
    expect(calculate(16, 'sqrt')).toBe(4);
  });

  test('propagates the negative square root error', () => {
    expect(() => calculate(-4, 'sqrt')).toThrow(
      'Cannot compute the square root of a negative number.'
    );
  });

  test('throws an error for a non-numeric sqrt operand', () => {
    expect(() => calculate(NaN, 'sqrt')).toThrow(
      'The operand must be a valid number.'
    );
  });

  test('throws an error for an unknown operation', () => {
    expect(() => calculate(1, 'modulus', 2)).toThrow(/Unknown operation/);
  });

  test('throws an error for non-numeric operands', () => {
    expect(() => calculate(NaN, 'add', 3)).toThrow(
      'Both operands must be valid numbers.'
    );
  });

  test('propagates the division by zero error', () => {
    expect(() => calculate(20, 'divide', 0)).toThrow(
      'Division by zero is not allowed.'
    );
  });

  test('propagates the modulo by zero error', () => {
    expect(() => calculate(5, 'mod', 0)).toThrow(
      'Modulo by zero is not allowed.'
    );
  });

  test('propagates tangent undefined error', () => {
    expect(() => calculate(Math.PI / 2, 'tan')).toThrow(
      'Tangent is undefined for this input.'
    );
  });

  test('propagates factorial domain errors', () => {
    expect(() => calculate(-3, 'fact')).toThrow(
      'Factorial is only defined for non-negative integers.'
    );
  });
});

describe('CLI behavior', () => {
  test('prints result for simple sums', () => {
    const calculatorPath = path.resolve(__dirname, '../calculator.js');
    const result = spawnSync(process.execPath, [calculatorPath, '1', '+', '1'], {
      encoding: 'utf8',
    });

    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe('2');
  });

  test('supports unary scientific operations from CLI', () => {
    const calculatorPath = path.resolve(__dirname, '../calculator.js');
    const result = spawnSync(process.execPath, [calculatorPath, 'cos', '0'], {
      encoding: 'utf8',
    });

    expect(result.status).toBe(0);
    expect(Number(result.stdout.trim())).toBeCloseTo(1);
  });

  test('returns an error for invalid unary scientific domain', () => {
    const calculatorPath = path.resolve(__dirname, '../calculator.js');
    const result = spawnSync(process.execPath, [calculatorPath, 'ln', '0'], {
      encoding: 'utf8',
    });

    expect(result.status).toBe(1);
    expect(result.stderr.trim()).toBe(
      'Error: Natural log is only defined for positive numbers.'
    );
  });
});
