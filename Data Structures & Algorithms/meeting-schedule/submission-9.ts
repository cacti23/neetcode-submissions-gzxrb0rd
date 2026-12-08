/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals: Interval[]): boolean {
        const n = intervals.length;
        if(n <= 1) return true;
        intervals.sort((a, b) => a.start - b.start);

        let end = intervals[0].end;

        for(let i = 1; i < n; i++) {
            const start = intervals[i].start;
            if(start < end) return false;

            end = intervals[i].end;
        }

        return true;
    }
}
