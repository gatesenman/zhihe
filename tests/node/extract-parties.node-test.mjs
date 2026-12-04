import test from 'node:test';
import assert from 'node:assert/strict';
import { localExtract } from '../../src/engine.ts';

test('同一行「甲方：… 乙方：…」时甲方不吞掉乙方', () => {
  const f = localExtract('甲方：张三有限公司 乙方：李四集团');
  assert.equal(f.partyA, '张三有限公司');
  assert.equal(f.partyB, '李四集团');
});
test('分行书写的甲乙方仍按行提取', () => {
  const f = localExtract('甲方：张三有限公司\n乙方：李四集团\n');
  assert.equal(f.partyA, '张三有限公司');
  assert.equal(f.partyB, '李四集团');
});
test('两个空格分隔的同行甲乙方保持兼容', () => {
  const f = localExtract('甲方：甲公司  乙方：乙公司');
  assert.equal(f.partyA, '甲公司');
  assert.equal(f.partyB, '乙公司');
});
