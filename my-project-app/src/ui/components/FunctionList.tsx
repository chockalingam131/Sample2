import React, { useState } from 'react';
import { function1 } from '../../functions/function1';
import { function2 } from '../../functions/function2';
import { function3 } from '../../functions/function3';
import { function4 } from '../../functions/function4';
import { function5 } from '../../functions/function5';
import { function6 } from '../../functions/function6';
import { function7 } from '../../functions/function7';

const FunctionList: React.FC = () => {
    const [result, setResult] = useState<any>(null);

    const handleFunction1 = (input: number) => {
        setResult(function1(input));
    };

    const handleFunction2 = (input1: string, input2: string) => {
        setResult(function2(input1, input2));
    };

    const handleFunction3 = (input: string, char: string) => {
        setResult(function3(input, char));
    };

    const handleFunction4 = (input: string) => {
        setResult(function4(input));
    };

    const handleFunction5 = (num: number, range: number) => {
        setResult(function5(num, range));
    };

    const handleFunction6 = (input: number) => {
        const factorialRecursive = function6.factorialRecursive(input);
        const factorialNonRecursive = function6.factorialNonRecursive(input);
        setResult({ recursive: factorialRecursive, nonRecursive: factorialNonRecursive });
    };

    const handleFunction7 = (input: number) => {
        const fibonacciRecursive = function7.fibonacciRecursive(input);
        const fibonacciNonRecursive = function7.fibonacciNonRecursive(input);
        setResult({ recursive: fibonacciRecursive, nonRecursive: fibonacciNonRecursive });
    };

    return (
        <div>
            <h2>Function List</h2>
            <div>
                <button onClick={() => handleFunction1(10)}>Function 1</button>
                <button onClick={() => handleFunction2('test', 'test')}>Function 2</button>
                <button onClick={() => handleFunction3('hello', 'e')}>Function 3</button>
                <button onClick={() => handleFunction4('hello')}>Function 4</button>
                <button onClick={() => handleFunction5(3, 30)}>Function 5</button>
                <button onClick={() => handleFunction6(5)}>Function 6</button>
                <button onClick={() => handleFunction7(5)}>Function 7</button>
            </div>
            <div>
                <h3>Result:</h3>
                <pre>{JSON.stringify(result, null, 2)}</pre>
            </div>
        </div>
    );
};

export default FunctionList;