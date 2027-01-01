import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const element = () => ({ textContent: '', classList: { add() {}, remove() {} }, style: {} });
const context = {
  console,
  Math,
  Date,
  localStorage: { getItem: () => '0', setItem() {}, removeItem() {} },
  confirm: () => true,
  document: {
    getElementById(id) { return id === 'gameCanvas' ? { width: 800, height: 600, getContext: () => ({}) } : element(); },
    addEventListener() {},
  },
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('../script.js', import.meta.url), 'utf8'), context);

test('multi-ball power-up grows a four-ball state only to the cap', () => {
  const balls = [1, 2, 3, 4].map((x) => ({ x, y: 0 }));
  const next = context.cloneBallsForMultiBall(balls);
  assert.equal(next.length, 5);
  assert.equal(JSON.stringify(next.slice(0, 4)), JSON.stringify(balls));
});
