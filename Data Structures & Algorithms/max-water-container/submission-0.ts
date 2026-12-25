class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let maxArea = 0;
        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const currArea = (right - left) * Math.min(heights[left], heights[right]);
            if (maxArea < currArea) {
                maxArea = currArea;
            }

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxArea;
    }
}
