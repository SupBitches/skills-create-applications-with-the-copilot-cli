/**
 * Unit tests for calculator.js
 *
 * Covers the four basic arithmetic operations (addition, subtraction,
 * multiplication, division), the calculate() dispatcher, and edge cases
 * such as division by zero and invalid input.
 */

const { add, subtract, multiply, divide, calculate } = require('../calculator');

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
  ])('calculate(%p, "%s", %p) => %p', (operation, a, b, expected) => {
    expect(calculate(a, operation, b)).toBe(expected);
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
});
