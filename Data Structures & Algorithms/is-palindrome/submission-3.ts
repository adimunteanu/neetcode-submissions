class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let normalizedS = s
            .toLowerCase()
            .split("")
            .filter(
                (char: string) =>
                    (char.charCodeAt(0) >= "a".charCodeAt(0) &&
                        char.charCodeAt(0) <= "z".charCodeAt(0)) ||
                    (char.charCodeAt(0) >= "0".charCodeAt(0) &&
                        char.charCodeAt(0) <= "9".charCodeAt(0)),
            );
        let left = 0;
        let right = normalizedS.length - 1;

        console.log(normalizedS);

        while (left < right) {
            console.log(left, right, normalizedS[left] !== normalizedS[right]);
            if (normalizedS[left] !== normalizedS[right]) {
                return false;
            } else {
                left++;
                right--;
            }
        }

        return true;
    }
}
