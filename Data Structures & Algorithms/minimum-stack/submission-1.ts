class MinStack {
    private stack = [];
    private minStack = [];
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        if (this.minStack.length === 0) {
            this.minStack.push(val);
        } else if (val <= this.minStack[this.minStack.length - 1]) {
            this.minStack.push(val);
        }

        this.stack.push(val);
    }

    /**
     * @return {void}
     */
    pop(): void {
        if (this.minStack[this.minStack.length - 1] === this.stack[this.stack.length - 1]) {
            this.minStack.pop();
        }

        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}
