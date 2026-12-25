class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const stack = [];

        for (let token of tokens) {
            if (isNaN(Number(token))) {
                const operand2 = stack.pop();
                const operand1 = stack.pop();

                if (token === "+") {
                    stack.push(operand1 + operand2);
                }
                if (token === "-") {
                    stack.push(operand1 - operand2);
                }
                if (token === "*") {
                    stack.push(operand1 * operand2);
                }
                if (token === "/") {
                    stack.push(Math.trunc(operand1 / operand2));
                }
            } else {
                stack.push(Number(token));
            }
        }
        
        return stack.pop();
    }
}
