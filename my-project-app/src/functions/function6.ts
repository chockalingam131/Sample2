export const factorialRecursive = (n: number): number => {
    if (n <= 1) {
        return 1;
    }
    return n * factorialRecursive(n - 1);
};

export const factorialIterative = (n: number): number => {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};