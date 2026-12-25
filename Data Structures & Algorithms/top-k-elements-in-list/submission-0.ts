class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let freqMap: { [key: string]: number } = {};

        for (let num of nums) {
            if (String(num) in freqMap) {
                freqMap[String(num)]++;
            } else {
                freqMap[String(num)] = 0;
            }
        }

        const intermediate = Object.entries(freqMap).sort(([, freq1], [, freq2]) => freq2 - freq1);
        console.log(intermediate);
        const afterslice = intermediate.slice(0,k);
        console.log(afterslice);
        const afterMap = afterslice.map(([num]) => +num);
        console.log(afterMap);
        return afterMap;
    }
}
