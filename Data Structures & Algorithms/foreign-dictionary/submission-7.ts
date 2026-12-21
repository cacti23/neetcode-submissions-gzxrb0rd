class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    // ⏱ TC:
    //
    // Let:
    // N = number of words
    // T = total number of characters across all words
    // V = number of unique characters
    // E = number of unique directed edges
    //
    // Step 1: Build Character Set
    // - Traverse all words and characters: O(T)
    //
    // Step 2: Build Graph
    // - Compare adjacent words: O(N + T)
    //   - Outer loop: N - 1 adjacent word pairs.
    //   - Each comparison scans up to the shorter word length.
    //   - Total character comparisons across all pairs: O(T).
    // - Insert unique edges using Set: O(1) average per insertion.
    // - Total: O(N + T)
    //
    // Step 3: Topological Sort (Kahn's Algorithm)
    // - Initialize queue and count characters: O(26)
    // - BFS traversal: O(V + E)
    // - Process each vertex once and each unique edge once.
    // - Total: O(V + E)
    //
    // Step 4: Combine
    // - Sequential: O(T) + O(N + T) + O(26) + O(V + E)
    // - Final TC: O(N + T + V + E)
    //
    // 📦 SC:
    // - Graph: O(26 + E) — 26 adjacency sets and unique edges.
    // - Indegree array: O(26)
    // - Present array: O(26)
    // - Queue: O(V)
    // - Topological order: O(V)
    // - Output string: O(V)
    // - Final SC (including output): O(26 + E + V) = O(V + E)
    // - Auxiliary SC (excluding output): O(26 + E + V) = O(V + E)
    foreignDictionary(words: string[]): string {
        const n = words.length;
        if (n === 0) return "";

        const graph = Array.from({ length: 26 }, () => new Set<number>());
        const indeg: number[] = Array(26).fill(0);
        const present: boolean[] = Array(26).fill(false);

        for (const w of words) {
            for (const ch of w) {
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

                if (!graph[from].has(to)) {
                    graph[from].add(to);
                    indeg[to]++;
                }
            }
        }

        const queue: number[] = [];
        let totalChars = 0;

        for (let i = 0; i < 26; i++) {
            if (present[i]) {
                totalChars++;
                if (indeg[i] === 0) queue.push(i);
            }
        }

        let front = 0;
        const order: string[] = [];

        while (front < queue.length) {
            const node = queue[front++];

            order.push(String.fromCharCode(node + 97));

            for (const nei of graph[node] ?? []) {
                indeg[nei]--;

                if (indeg[nei] === 0) {
                    queue.push(nei);
                }
            }
        }

        return order.length === totalChars ? order.join("") : "";
    }
}
