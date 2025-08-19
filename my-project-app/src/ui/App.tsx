import React, { useState } from 'react';
import { getFactors } from '../functions/function1';

function areStringsEqual(a: string, b: string) {
  return a === b ? 'Equal' : 'Unequal';
}

function charFrequency(str: string, char: string) {
  return str.split('').filter(c => c === char).length;
}

function countVowels(str: string) {
  return (str.match(/[aeiou]/gi) || []).length;
}

function divisibleInRange(start: number, end: number, divisor: number) {
  const result = [];
  for (let i = start; i <= end; i++) {
    if (i % divisor === 0) result.push(i);
  }
  return result;
}

function factorialIterative(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function factorialRecursive(n: number): number {
  if (n <= 1) return 1;
  return n * factorialRecursive(n - 1);
}

function fibonacciIterative(n: number): number[] {
  const seq = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    seq.push(a);
    [a, b] = [b, a + b];
  }
  return seq;
}

function fibonacciRecursive(n: number): number[] {
  function fib(i: number): number {
    if (i <= 1) return i;
    return fib(i - 1) + fib(i - 2);
  }
  return Array.from({ length: n }, (_, i) => fib(i));
}

const App: React.FC = () => {
  // States for each function
  const [factorNum, setFactorNum] = useState('');
  const [factors, setFactors] = useState<number[]>([]);

  const [strA, setStrA] = useState('');
  const [strB, setStrB] = useState('');
  const [eqResult, setEqResult] = useState('');

  const [freqStr, setFreqStr] = useState('');
  const [freqChar, setFreqChar] = useState('');
  const [freqResult, setFreqResult] = useState<number | null>(null);

  const [vowelStr, setVowelStr] = useState('');
  const [vowelCount, setVowelCount] = useState<number | null>(null);

  const [divStart, setDivStart] = useState('');
  const [divEnd, setDivEnd] = useState('');
  const [divBy, setDivBy] = useState('');
  const [divResult, setDivResult] = useState<number[]>([]);

  const [factNum, setFactNum] = useState('');
  const [factIter, setFactIter] = useState<number | null>(null);
  const [factRec, setFactRec] = useState<number | null>(null);

  const [fibNum, setFibNum] = useState('');
  const [fibIter, setFibIter] = useState<number[]>([]);
  const [fibRec, setFibRec] = useState<number[]>([]);

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>1. Print all the factors of a given number</h2>
      <input type="number" value={factorNum} onChange={e => setFactorNum(e.target.value)} placeholder="Enter number" />
      <button onClick={() => setFactors(getFactors(Number(factorNum)))}>Get Factors</button>
      <div>Factors: {factors.join(', ')}</div>

      <h2>2. Print if the two given strings are equal or unequal</h2>
      <input value={strA} onChange={e => setStrA(e.target.value)} placeholder="String A" />
      <input value={strB} onChange={e => setStrB(e.target.value)} placeholder="String B" />
      <button onClick={() => setEqResult(areStringsEqual(strA, strB))}>Compare</button>
      <div>Result: {eqResult}</div>

      <h2>3. Print the frequency of the given character in the given string</h2>
      <input value={freqStr} onChange={e => setFreqStr(e.target.value)} placeholder="String" />
      <input value={freqChar} maxLength={1} onChange={e => setFreqChar(e.target.value)} placeholder="Char" style={{ width: 40 }} />
      <button onClick={() => setFreqResult(charFrequency(freqStr, freqChar))}>Get Frequency</button>
      <div>Frequency: {freqResult !== null ? freqResult : ''}</div>

      <h2>4. Print the number of vowels in the given string</h2>
      <input value={vowelStr} onChange={e => setVowelStr(e.target.value)} placeholder="String" />
      <button onClick={() => setVowelCount(countVowels(vowelStr))}>Count Vowels</button>
      <div>Vowels: {vowelCount !== null ? vowelCount : ''}</div>

      <h2>5. Print all the numbers divisible by a given number in the range</h2>
      <input type="number" value={divStart} onChange={e => setDivStart(e.target.value)} placeholder="Start" />
      <input type="number" value={divEnd} onChange={e => setDivEnd(e.target.value)} placeholder="End" />
      <input type="number" value={divBy} onChange={e => setDivBy(e.target.value)} placeholder="Divisor" />
      <button onClick={() => setDivResult(divisibleInRange(Number(divStart), Number(divEnd), Number(divBy)))}>Get Numbers</button>
      <div>Numbers: {divResult.join(', ')}</div>

      <h2>6. Find the factorial of a number (recursion & without recursion)</h2>
      <input type="number" value={factNum} onChange={e => setFactNum(e.target.value)} placeholder="Number" />
      <button onClick={() => {
        setFactIter(factorialIterative(Number(factNum)));
        setFactRec(factorialRecursive(Number(factNum)));
      }}>Get Factorial</button>
      <div>Iterative: {factIter !== null ? factIter : ''}</div>
      <div>Recursive: {factRec !== null ? factRec : ''}</div>

      <h2>7. Display the Fibonacci series (recursion & without recursion)</h2>
      <input type="number" value={fibNum} onChange={e => setFibNum(e.target.value)} placeholder="Length" />
      <button onClick={() => {
        setFibIter(fibonacciIterative(Number(fibNum)));
        setFibRec(fibonacciRecursive(Number(fibNum)));
      }}>Get Fibonacci</button>
      <div>Iterative: {fibIter.join(', ')}</div>
      <div>Recursive: {fibRec.join(', ')}</div>
    </div>
  );
};

export default App;