// ⏱️ TC:
// Step 1: Sort intervals by start time — O(n log n)
// Step 2: Iterate through remaining n-1 intervals — O(n)
// Step 3: Each iteration: heap enqueue + optional dequeue — O(log n)
// Combine → O(n log n) + O(n log n) = O(n log n)

// 📦 SC:
// Min-heap stores at most n meeting end times — O(n)
// Sorting space — O(log n) auxiliary (typical JS engine implementation)
// Total auxiliary space — O(n)
/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        // only stores ending time
        if(intervals.length === 0) return 0;


        const minHeap = new MinPriorityQueue();

        intervals.sort((a, b) => a.start - b.start);

        minHeap.enqueue(intervals[0].end);

        for(let i = 1; i < intervals.length; i++) {
            if(intervals[i].start >= minHeap.front()) {
                minHeap.dequeue();
            } 
            minHeap.enqueue(intervals[i].end);
        }

        return minHeap.size();
    }
}
