class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            if (map.has(target - nums[i])) {
                return [
                    Math.min(i, map.get(target - nums[i])),
                    Math.max(i, map.get(target - nums[i])),
                ];
            }

            map.set(nums[i], i);
        }
    }
}
