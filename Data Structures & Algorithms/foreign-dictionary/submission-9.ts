class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words: string[]): string {
        const n = words.length;

        if (n === 0) return "";

        // setup the ds for ch
        const graph = new Map<string, Set<string>>();
        const indeg = new Map<string, number>();

        for(const word of words) { // N
            for(const ch of word) { // L
                if(!graph.has(ch)) {
                    graph.set(ch, new Set());
                }

                if(!indeg.has(ch)) {
                    indeg.set(ch, 0);
                }
            }
        }

        // populate graph and indeg
        for (let i = 0; i < n - 1; i++) { // N
            const w1 = words[i];
            const w2 = words[i + 1];

            let j = 0;

            while (j < w1.length && j < w2.length && w1[j] === w2[j]) {
                j++;
            }

            if (j === w1.length && j === w2.length) {
                // both are same words
                continue;
            } else if (j === w1.length) {
                // w1 is a prefix of w2
                continue;
            } else if (j === w2.length) {
                // w2 is the prefix of w1
                // this is invalid in a dictionary
                return "";
            } else { 
                const u = w1[j];
                const v = w2[j];

                if(!graph.get(u).has(v)) {
                    graph.get(u).add(v);
                    let val = indeg.get(v);
                    indeg.set(v, val + 1);
                }
            }
        }

        const queue: string[] = [];
        const order: string[] = [];
        let front = 0;


        for(const [key, val] of indeg) { // 26
            if(val === 0) {
                queue.push(key);
            }
        }

        console.log(indeg);
        console.log(queue);

        while(front < queue.length) {
            const currChar = queue[front++];

            order.push(currChar);

            for(const neiChar of graph.get(currChar) ?? []) {
                const val = indeg.get(neiChar);
                indeg.set(neiChar, val - 1);
                if(val - 1 === 0) {
                    queue.push(neiChar);
                    indeg.delete(neiChar);
                }
            }
        }

        return order.length === graph.size ? order.join(""): "";
    }
}
