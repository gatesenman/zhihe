import test from 'node:test';
import assert from 'node:assert/strict';
import { localExtract } from '../../src/engine.ts';

test('「不得以美元结算」不得把人民币合同判成 USD', () => {
  const f = localExtract('合同金额：10000元。双方不得以美元结算，本协议适用中华人民共和国法律。');
  assert.equal(f.currency, '人民币');
  assert.equal(f.amount, 10000);
});
test('明确以美元计价或金额带 USD 时为 USD', () => {
  assert.equal(localExtract('币种：美元\n合同金额：8000元').currency, 'USD');
  assert.equal(localExtract('总价 5000 美元整。').currency, 'USD');
});
test('未提及外币时默认为人民币', () => {
  assert.equal(localExtract('合同金额：8000元。').currency, '人民币');
});
