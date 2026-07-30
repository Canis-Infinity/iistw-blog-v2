import { describe, expect, it } from 'vitest';
import { formatDate } from '@/utils/dateFormatter';

describe('formatDate', () => {
  it('formats dates as yyyy-mm-dd', () => {
    expect(formatDate('2026-07-30T10:20:30.000Z')).toBe('2026-07-30');
  });
});
