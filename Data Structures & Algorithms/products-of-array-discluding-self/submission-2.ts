class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const leftProduct: number[] = Array.from({ length: nums.length });
        const rightProduct: number[] = Array.from({ length: nums.length });

        leftProduct[0] = nums[0];
        rightProduct[nums.length - 1] = nums[nums.length - 1];

        for (let i = 1; i < nums.length; i++) {
            leftProduct[i] = leftProduct[i - 1] * nums[i];
        }

        for (let i = nums.length - 2; i >= 0; i--) {
            rightProduct[i] = rightProduct[i + 1] * nums[i];
        }
        const result = [];

        for (let i = 0; i < nums.length; i++) {
            if (i === 0) {
                result.push(rightProduct[i + 1]);
            } else if (i === nums.length - 1) {
                result.push(leftProduct[i - 1]);
            } else {
                result.push(leftProduct[i - 1] * rightProduct[i + 1]);
            }
        }

        return result;
    }
}
