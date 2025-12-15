export class DateUtil {
  /**
   * Check whether two closed date/time intervals overlap.
   *
   * Rules (aligned with provided test cases):
   * - If any argument is null/undefined -> false
   * - Endpoints are inclusive (end == start counts as overlap)
   * - If an interval is invalid (start > end) or any date is invalid -> false
   */
  static hasOverlap(
    start1: Date | null | undefined,
    end1: Date | null | undefined,
    start2: Date | null | undefined,
    end2: Date | null | undefined,
  ): boolean {
    if (!start1 || !end1 || !start2 || !end2) return false;

    const s1 = start1.getTime();
    const e1 = end1.getTime();
    const s2 = start2.getTime();
    const e2 = end2.getTime();

    if ([s1, e1, s2, e2].some(Number.isNaN)) return false;
    if (s1 > e1 || s2 > e2) return false;

    // Closed interval overlap: [s1,e1] overlaps [s2,e2] iff s1 <= e2 && s2 <= e1
    return s1 <= e2 && s2 <= e1;
  }
}
