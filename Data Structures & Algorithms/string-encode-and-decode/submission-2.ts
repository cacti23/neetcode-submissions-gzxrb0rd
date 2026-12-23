// encode(strs):
// TC: O(N × L) — loop takes O(N), and joining copies O(N × L) total characters.
// SC: O(N × L) — result array and encoded string store O(N × L) total characters.

// decode(str):
// TC: O(N × L) — traverse the encoded string and extract all N strings.
// SC: O(N × L) — store the decoded strings, containing O(N × L) total characters.
class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        const res: string[] = [];

        for(let s of strs) {
            res.push(String(s.length), "#", s);
        }

        return res.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let res: string[] = [];
        let i = 0;

        while(i < str.length) {
            let j = i;

            while(str[j] !== "#") {
                j++;
            }

            const wordlen = Number(str.slice(i, j));
            i = j + 1;
            j = i + wordlen;

            const word = str.slice(i, j);
            res.push(word);
            i = j;
        }

        return res;
    }
}
