export function getDivisibleNumbers(num: number, range: number): number[] {
    const result: number[] = [];
    for (let i = 1; i <= range; i++) {
        if (i % num === 0) {
            result.push(i);
        }
    }
    return result;
}