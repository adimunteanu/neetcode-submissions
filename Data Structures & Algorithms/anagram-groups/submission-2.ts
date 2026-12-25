class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result = new Map<string, Array<string>>();
        for (let str of strs) {
            let frequencyVector: number[] = Array.from({ length: 26 }).fill(0) as number[];

            for (let char of str) {
                const indexOfChar = char.charCodeAt(0) - 97;
                frequencyVector[indexOfChar]++;
            }
            // console.log(frequencyVector);

            const groupKey = frequencyVector.reduce(
                (acc, currFrequency, index) =>
                    acc + String.fromCharCode(index + 97) + String(currFrequency),
                "",
            );

            // console.log(groupKey);

            // console.log(result);
            if (result.has(groupKey)) {
                result.set(groupKey, [...result.get(groupKey), str]);
            } else {
                result.set(groupKey, [str]);
            }
            // console.log(result);
        }

        return Array.from(result.values());
    }
}
