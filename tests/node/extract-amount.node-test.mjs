import test from 'node:test';
import assert from 'node:assert/strict';
import { localExtract } from '../../src/engine.ts';

test('后文「合同金额 10 万元」不得把先前的「总价 100 元」放大为 100 万', () => {
  const f = localExtract('总价：100元。若违约，赔偿不超过合同金额10万元。');
  assert.equal(f.amount, 100);
});
test('同一处「12.5万元」仍按万元换算', () => {
  assert.equal(localExtract('合同金额为 12.5万元整。').amount, 125000);
});
test('带千分位的元金额不去放大', () => {
  assert.equal(localExtract('总金额：1,250,000.50元').amount, 1250000.5);
});
test('没有金额字段时为 undefined', () => {
  assert.equal(localExtract('甲乙双方友好协商。').amount, undefined);
});
