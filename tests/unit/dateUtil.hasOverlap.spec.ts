import { describe, it, expect } from 'vitest';
import { DateUtil } from '@/utils/DateUtil';

function d(y: number, m: number, day: number): Date {
  // Use UTC midnight to make tests timezone-stable.
  return new Date(Date.UTC(y, m - 1, day));
}

describe('DateUtil.hasOverlap', () => {
  it('测试两个时间段有交集的情况', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 10);
    const start2 = d(2023, 1, 5);
    const end2 = d(2023, 1, 15);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(true);
  });

  it('测试两个时间段无交集的情况', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 10);
    const start2 = d(2023, 1, 15);
    const end2 = d(2023, 1, 20);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });

  it('测试一个时间段完全包含另一个时间段的情况', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 20);
    const start2 = d(2023, 1, 5);
    const end2 = d(2023, 1, 10);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(true);
  });

  it('测试两个时间段端点相等的情况', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 10);
    const start2 = d(2023, 1, 10);
    const end2 = d(2023, 1, 20);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(true);
  });

  it('测试第一个时间段的开始日期为null', () => {
    const start1 = null;
    const end1 = d(2023, 1, 10);
    const start2 = d(2023, 1, 5);
    const end2 = d(2023, 1, 15);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });

  it('测试第一个时间段的结束日期为null', () => {
    const start1 = d(2023, 1, 1);
    const end1 = null;
    const start2 = d(2023, 1, 5);
    const end2 = d(2023, 1, 15);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });

  it('测试第二个时间段的开始日期为null', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 10);
    const start2 = null;
    const end2 = d(2023, 1, 15);

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });

  it('测试第二个时间段的结束日期为null', () => {
    const start1 = d(2023, 1, 1);
    const end1 = d(2023, 1, 10);
    const start2 = d(2023, 1, 5);
    const end2 = null;

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });

  it('测试所有参数都为null', () => {
    const start1 = null;
    const end1 = null;
    const start2 = null;
    const end2 = null;

    const result = DateUtil.hasOverlap(start1, end1, start2, end2);

    expect(result).toBe(false);
  });
});
