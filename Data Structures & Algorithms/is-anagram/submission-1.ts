class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const seenMap = new Map();

        for (let char of s) {
            if (seenMap.has(char)) {
                seenMap.set(char, seenMap.get(char) + 1);
            } else {
                seenMap.set(char, 1);
            }
        }

        for (let char of t) {
            if (seenMap.has(char)) {
                if (seenMap.get(char) === 1) {
                    seenMap.delete(char);
                } else {
                    seenMap.set(char, seenMap.get(char) - 1);
                }
            } else {
                return false;
            }
        }

        return seenMap.size === 0;
    }
}
