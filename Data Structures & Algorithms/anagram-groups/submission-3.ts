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

            const groupKey = frequencyVector.reduce(
                (acc, currFrequency, index) =>
                    acc + String.fromCharCode(index + 97) + String(currFrequency),
                "",
            );


            if (result.has(groupKey)) {
                result.set(groupKey, [...result.get(groupKey), str]);
            } else {
                result.set(groupKey, [str]);
            }
        }

        return Array.from(result.values());
    }
}
