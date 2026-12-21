class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words: string[]): string {
        const n = words.length;
        if (n === 0) return "";

        const graph = Array.from({ length: 26 }, () => new Set<number>());
        const indeg: number[] = Array(26).fill(0);
        const present: boolean[] = Array(26).fill(false);
        
        for(const w of words) {
            for(const ch of w) {
                const idx = ch.charCodeAt(0) - 97;
                present[idx] = true;
            }
        }

        // words is the dictionary
        for (let i = 0; i < n - 1; i++) {
            const w1 = words[i];
            const w2 = words[i + 1];

            let j = 0;

            while (j < w1.length && j < w2.length && w1[j] === w2[j]) j++;

            if (j === w1.length && j === w2.length) continue;
            else if (j === w1.length) {
                // w1 is the prefix of w2
                continue;
            } else if (j === w2.length) {
                // w2 is the prefix of w1 is cannot happen in a dictionary
                // hence we are returning
                return "";
            } else {
                // ascii val
                const from = w1.charCodeAt(j) - 97;
                const to = w2.charCodeAt(j) - 97;

                if(!graph[from].has(to)) {
                    graph[from].add(to);
                    indeg[to]++;
                }
            }
        }

        const queue: number[] = [];
        let totalChars = 0;
    

        for(let i = 0; i < 26; i++) {
            if(present[i]) {
                totalChars++;
                if(indeg[i] === 0) queue.push(i);
            }
        }

        let front = 0;
        const order: string[] = [];

        while(front < queue.length) {
            const node = queue[front++];

            order.push(String.fromCharCode(node + 97));

            for(const nei of graph[node] ?? []) {
                indeg[nei]--;

                if(indeg[nei] === 0) {
                    queue.push(nei);
                }
            }
        }

        return order.length === totalChars ? order.join('') : '';
    }
}
