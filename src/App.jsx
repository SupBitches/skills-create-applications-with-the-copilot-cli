import React, { useMemo, useState } from 'react';

const EPSILON = 1e-12;

function factorial(value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error('Factorial needs a non-negative integer.');
  }

  let result = 1;
  for (let i = 2; i <= value; i += 1) {
    result *= i;
  }
  return result;
}

function toRadians(value, angleMode) {
  return angleMode === 'DEG' ? (value * Math.PI) / 180 : value;
}

function fromRadians(value, angleMode) {
  return angleMode === 'DEG' ? (value * 180) / Math.PI : value;
}

function unaryCalculate(operation, value, angleMode) {
  switch (operation) {
    case 'sqrt':
      if (value < 0) throw new Error('Square root needs a non-negative number.');
      return Math.sqrt(value);
    case 'sin':
      return Math.sin(toRadians(value, angleMode));
    case 'cos':
      return Math.cos(toRadians(value, angleMode));
    case 'tan': {
      const radians = toRadians(value, angleMode);
      if (Math.abs(Math.cos(radians)) < EPSILON) {
        throw new Error('Tangent is undefined at this angle.');
      }
      return Math.tan(radians);
    }
    case 'asin':
      if (value < -1 || value > 1) throw new Error('asin input must be in [-1, 1].');
      return fromRadians(Math.asin(value), angleMode);
    case 'acos':
      if (value < -1 || value > 1) throw new Error('acos input must be in [-1, 1].');
      return fromRadians(Math.acos(value), angleMode);
    case 'atan':
      return fromRadians(Math.atan(value), angleMode);
    case 'ln':
      if (value <= 0) throw new Error('ln needs a positive number.');
      return Math.log(value);
    case 'log10':
      if (value <= 0) throw new Error('log10 needs a positive number.');
      return Math.log10(value);
    case 'abs':
      return Math.abs(value);
    case 'exp':
      return Math.exp(value);
    case 'fact':
      return factorial(value);
    default:
      throw new Error('Unsupported unary operation.');
  }
}

function binaryCalculate(operation, left, right) {
  switch (operation) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (Math.abs(right) < EPSILON) throw new Error('Division by zero is not allowed.');
      return left / right;
    case '%':
      if (Math.abs(right) < EPSILON) throw new Error('Modulo by zero is not allowed.');
      return left % right;
    case '^':
      return Math.pow(left, right);
    default:
      throw new Error('Unsupported binary operation.');
  }
}

function formatValue(value) {
  if (!Number.isFinite(value)) return 'Error';
  const rounded = Number(value.toPrecision(14));
  return String(rounded);
}

const scientificButtons = [
  { label: 'sin', type: 'unary', value: 'sin' },
  { label: 'cos', type: 'unary', value: 'cos' },
  { label: 'tan', type: 'unary', value: 'tan' },
  { label: 'xʸ', type: 'binary', value: '^' },
  { label: '√x', type: 'unary', value: 'sqrt' },
  { label: 'x!', type: 'unary', value: 'fact' },
  { label: 'ln', type: 'unary', value: 'ln' },
  { label: 'log', type: 'unary', value: 'log10' },
  { label: 'asin', type: 'unary', value: 'asin' },
  { label: 'acos', type: 'unary', value: 'acos' },
  { label: 'atan', type: 'unary', value: 'atan' },
  { label: 'exp', type: 'unary', value: 'exp' },
];

const mainButtons = [
  { label: 'AC', type: 'action', value: 'clear' },
  { label: '⌫', type: 'action', value: 'backspace' },
  { label: '+/-', type: 'action', value: 'negate' },
  { label: '%', type: 'binary', value: '%' },
  { label: 'π', type: 'constant', value: Math.PI },
  { label: 'e', type: 'constant', value: Math.E },
  { label: '7', type: 'digit', value: '7' },
  { label: '8', type: 'digit', value: '8' },
  { label: '9', type: 'digit', value: '9' },
  { label: '/', type: 'binary', value: '/' },
  { label: '4', type: 'digit', value: '4' },
  { label: '5', type: 'digit', value: '5' },
  { label: '6', type: 'digit', value: '6' },
  { label: '*', type: 'binary', value: '*' },
  { label: '1', type: 'digit', value: '1' },
  { label: '2', type: 'digit', value: '2' },
  { label: '3', type: 'digit', value: '3' },
  { label: '-', type: 'binary', value: '-' },
  { label: '0', type: 'digit', value: '0' },
  { label: '.', type: 'decimal', value: '.' },
  { label: '=', type: 'action', value: 'equals' },
  { label: '+', type: 'binary', value: '+' },
];

export default function App() {
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState(null);
  const [pendingOperation, setPendingOperation] = useState(null);
  const [awaitingNewEntry, setAwaitingNewEntry] = useState(true);
  const [angleMode, setAngleMode] = useState('RAD');
  const [error, setError] = useState('');

  const expression = useMemo(() => {
    if (storedValue === null || pendingOperation === null) return '';
    return `${formatValue(storedValue)} ${pendingOperation}`;
  }, [storedValue, pendingOperation]);

  function resetAll() {
    setDisplay('0');
    setStoredValue(null);
    setPendingOperation(null);
    setAwaitingNewEntry(true);
    setError('');
  }

  function setNumericDisplay(value) {
    setDisplay(formatValue(value));
    setAwaitingNewEntry(true);
  }

  function readDisplayAsNumber() {
    const value = Number(display);
    if (Number.isNaN(value)) {
      throw new Error('Current value is invalid.');
    }
    return value;
  }

  function inputDigit(digit) {
    if (error) setError('');
    if (awaitingNewEntry) {
      setDisplay(digit);
      setAwaitingNewEntry(false);
      return;
    }
    setDisplay((prev) => (prev === '0' ? digit : `${prev}${digit}`));
  }

  function inputDecimal() {
    if (error) setError('');
    if (awaitingNewEntry) {
      setDisplay('0.');
      setAwaitingNewEntry(false);
      return;
    }
    setDisplay((prev) => (prev.includes('.') ? prev : `${prev}.`));
  }

  function applyUnary(operation) {
    try {
      const current = readDisplayAsNumber();
      const result = unaryCalculate(operation, current, angleMode);
      setNumericDisplay(result);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function applyBinary(operation) {
    try {
      const current = readDisplayAsNumber();
      if (storedValue !== null && pendingOperation !== null && !awaitingNewEntry) {
        const result = binaryCalculate(pendingOperation, storedValue, current);
        setStoredValue(result);
        setDisplay(formatValue(result));
      } else {
        setStoredValue(current);
      }
      setPendingOperation(operation);
      setAwaitingNewEntry(true);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function applyEquals() {
    if (pendingOperation === null || storedValue === null) return;
    try {
      const right = readDisplayAsNumber();
      const result = binaryCalculate(pendingOperation, storedValue, right);
      setDisplay(formatValue(result));
      setStoredValue(null);
      setPendingOperation(null);
      setAwaitingNewEntry(true);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function backspace() {
    if (awaitingNewEntry) return;
    setDisplay((prev) => {
      if (prev.length <= 1 || (prev.length === 2 && prev.startsWith('-'))) return '0';
      return prev.slice(0, -1);
    });
  }

  function negate() {
    if (display === '0') return;
    setDisplay((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`));
  }

  function handleButton(button) {
    const { type, value } = button;
    if (type === 'digit') {
      inputDigit(value);
      return;
    }
    if (type === 'decimal') {
      inputDecimal();
      return;
    }
    if (type === 'constant') {
      setDisplay(formatValue(value));
      setAwaitingNewEntry(true);
      setError('');
      return;
    }
    if (type === 'unary') {
      applyUnary(value);
      return;
    }
    if (type === 'binary') {
      applyBinary(value);
      return;
    }
    if (type === 'action') {
      if (value === 'clear') resetAll();
      if (value === 'backspace') backspace();
      if (value === 'negate') negate();
      if (value === 'equals') applyEquals();
    }
  }

  return (
    <main className="page">
      <section className="calculator">
        <header className="display-panel">
          <div className="status-line">
            <span className="mode-chip">{angleMode}</span>
            <span className="expression">{expression}</span>
          </div>
          <output className="display">{display}</output>
          <div className="error">{error || '\u00A0'}</div>
        </header>

        <div className="mode-switch">
          <button
            type="button"
            className={angleMode === 'RAD' ? 'active' : ''}
            onClick={() => setAngleMode('RAD')}
          >
            RAD
          </button>
          <button
            type="button"
            className={angleMode === 'DEG' ? 'active' : ''}
            onClick={() => setAngleMode('DEG')}
          >
            DEG
          </button>
        </div>

        <div className="button-grid scientific-grid">
          {scientificButtons.map((button) => (
            <button
              type="button"
              key={button.label}
              className="btn btn-scientific"
              onClick={() => handleButton(button)}
            >
              {button.label}
            </button>
          ))}
        </div>

        <div className="button-grid main-grid">
          {mainButtons.map((button) => (
            <button
              type="button"
              key={button.label}
              className={`btn ${button.type === 'binary' ? 'btn-operator' : ''} ${
                button.label === '=' ? 'btn-equals' : ''
              }`}
              onClick={() => handleButton(button)}
            >
              {button.label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
