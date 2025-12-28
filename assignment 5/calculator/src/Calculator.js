import React, { useState } from 'react';
import './App.css';

export default function Calculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');

  const parse = (v) => {
    if (v === '' || v === null || v === undefined) return NaN;
    return Number(v);
  };

  const handle = (op) => {
    const x = parse(a);
    const y = parse(b);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResult('Enter valid numbers');
      return;
    }
    let r;
    switch (op) {
      case '+':
        r = x + y;
        break;
      case '-':
        r = x - y;
        break;
      case '*':
        r = x * y;
        break;
      case '/':
        if (y === 0) {
          setResult('Division by zero');
          return;
        }
        r = x / y;
        break;
      default:
        r = '';
    }
    setResult(String(r));
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <div className="inputs">
        <input
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
          placeholder="First number"
        />
        <input
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
          placeholder="Second number"
        />
      </div>
      <div className="buttons">
        <button onClick={() => handle('+')}>+</button>
        <button onClick={() => handle('-')}>-</button>
        <button onClick={() => handle('*')}>×</button>
        <button onClick={() => handle('/')}>÷</button>
      </div>
      <div className="result">Result: <span>{result}</span></div>
    </div>
  );
}
