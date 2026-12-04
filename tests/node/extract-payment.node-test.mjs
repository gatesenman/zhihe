import test from 'node:test';
import assert from 'node:assert/strict';
import { localExtract } from '../../src/engine.ts';

test('同一行「付款方式：…」能提取，不再因缺少换行而丢失', () => {
  const f = localExtract('付款方式：合同生效后30日内电汇。');
  assert.match(f.paymentTerms || '', /30日内电汇/);
});
test('「付款方式」后换行，且条款以「甲方应于合同生效后」开头时不再被掏空', () => {
  const f = localExtract('付款方式\n甲方应于合同生效后15日内支付尾款\n');
  assert.match(f.paymentTerms || '', /15日内支付尾款/);
});
test('文中句子含「付款」时仍可回退提取', () => {
  const f = localExtract('第三条。买方应在验收后付款。');
  assert.match(f.paymentTerms || '', /付款/);
});
