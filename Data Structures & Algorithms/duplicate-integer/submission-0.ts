class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const reducedNums = [...new Set(nums)];
        return reducedNums.length !== nums.length;
    }
}
