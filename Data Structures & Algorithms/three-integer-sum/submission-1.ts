class Solution {
    threeSum(nums: number[]): number[][] {
        const sortedNums = nums.sort((a, b) => a - b);
        const solutions: number[][] = [];

        for (let k = 0; k < sortedNums.length - 2; k++) {
            if (k > 0 && sortedNums[k] === sortedNums[k - 1]) {
                continue;
            }

            const rest = sortedNums.slice(k + 1);
            const results = this.twoSum(rest, -sortedNums[k]);

            for (const result of results) {
                solutions.push([sortedNums[k], ...result]);
            }
        }

        return solutions;
    }

    twoSum(nums: number[], target: number): number[][] {
        let left = 0;
        let right = nums.length - 1;

        const results: number[][] = [];

        while (left < right) {
            const sum = nums[left] + nums[right];

            if (sum === target) {
                results.push([nums[left], nums[right]]);

                left++;
                right--;

                // Skip duplicates
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }

                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }

        return results;
    }
}