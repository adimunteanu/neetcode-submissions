class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length === 0) {
            return 0;
        }

        const set = new Set(nums);

        let maxLength = 0;

        for (let num of set) {
            if (!set.has(num - 1)) {
                let currentNumber = num;
                let currentLength = 1;
                while (set.has(currentNumber) ) {
                    currentNumber++;
                    currentLength++;
                }

                if (currentLength - 1 > maxLength) {
                    maxLength = currentLength - 1;
                }
            } else {
                continue;
            }
        }

        return maxLength;
    }
}
