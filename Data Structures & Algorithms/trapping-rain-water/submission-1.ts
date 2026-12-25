class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let trappedWater = 0;

        let prefixMax = [];
        let max = 0;
        let suffixMax = [];

        for (let i = height.length - 1; i >= 0; i--) {
            if (max < height[i]) {
                max = height[i];
            }
            suffixMax.unshift(max);
        }

        max = 0;
        for (let i = 0; i < height.length; i++) {
            if (max < height[i]) {
                max = height[i];
            }
            prefixMax.push(max);
        }
        for (let i = 0; i < height.length; i++) {
            const maxWaterAtIndex = Math.max(Math.min(prefixMax[i], suffixMax[i]) - height[i], 0);

            trappedWater += maxWaterAtIndex;
        }

        return trappedWater;
    }
}
