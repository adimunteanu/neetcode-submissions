class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        let stack = [];
        const map = {
            "(": ")",
            "[": "]",
            "{": "}",
        };
        for (let char of s) {
            if (char in map) {
                stack.push(char);
            } else {
                if (map[stack.pop()] !== char) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
