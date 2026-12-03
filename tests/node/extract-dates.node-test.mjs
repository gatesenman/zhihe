import test from 'node:test';
import assert from 'node:assert/strict';
import { localExtract, daysTo } from '../../src/engine.ts';

test('中文日期规范化为补零的 YYYY-MM-DD', () => {
  const f = localExtract('签订日期：2026年1月5日。自 2026年1月5日 起至 2026年2月1日 止。');
  assert.equal(f.signDate, '2026-01-05');
  assert.equal(f.startDate, '2026-01-05');
  assert.equal(f.endDate, '2026-02-01');
});
test('斜杠日期同样补零', () => {
  const f = localExtract('签订日期：2026/3/9');
  assert.equal(f.signDate, '2026-03-09');
});
test('daysTo 按本地日历日计算，不受 ISO 日期被当成 UTC 的影响', () => {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth(), day = now.getDate();
  const pad = (n) => String(n).padStart(2, '0');
  const today = `${y}-${pad(m + 1)}-${pad(day)}`;
  const tomorrow = (() => { const d = new Date(y, m, day + 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; })();
  assert.equal(daysTo(today), 0);
  assert.equal(daysTo(tomorrow), 1);
  assert.equal(daysTo(undefined), Infinity);
  assert.equal(daysTo('not-a-date'), Infinity);
});
