class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const stack = [];
        const result: number[] = Array.from({ length: temperatures.length }).fill(0) as number[];

        for (let i = 0; i < temperatures.length; i++) {
            while (temperatures[stack[stack.length - 1]] < temperatures[i]) {
                const index = stack.pop();
                result[index] = i - index;
            }
            if (stack.length === 0 || temperatures[stack[stack.length - 1]] >= temperatures[i]) {
                stack.push(i);
            }
        }

        return result;
    }
}
