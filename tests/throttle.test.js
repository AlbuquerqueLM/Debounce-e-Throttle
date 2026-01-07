import { test } from 'node:test';
import assert from 'node:assert';
import { throttle } from '../throttle.js';

test('deve limitar execução a uma vez por período', async () => {
  let callCount = 0;
  const throttled = throttle(() => {
    callCount++;
  }, 100);

  throttled();
  throttled();
  throttled();

  assert.strictEqual(callCount, 1); // Primeira execução imediata

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 2); // Segunda execução após período
});

test('deve respeitar opção leading', async () => {
  let callCount = 0;
  const throttled = throttle(() => {
    callCount++;
  }, 100, { leading: false });

  throttled();
  assert.strictEqual(callCount, 0); // Não executa no início

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 1); // Executa no fim
});

test('deve respeitar opção trailing', async () => {
  let callCount = 0;
  const throttled = throttle(() => {
    callCount++;
  }, 100, { trailing: false });

  throttled();
  assert.strictEqual(callCount, 1); // Executa no início

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 1); // Não executa no fim
});

test('deve permitir cancelar execução pendente', async () => {
  let callCount = 0;
  const throttled = throttle(() => {
    callCount++;
  }, 100);

  throttled();
  throttled.cancel();

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 1); // Apenas a primeira execução
});

test('deve passar argumentos corretamente', async () => {
  let receivedArgs = null;
  const throttled = throttle((...args) => {
    receivedArgs = args;
  }, 100);

  throttled('arg1', 'arg2');

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.deepStrictEqual(receivedArgs, ['arg1', 'arg2']);
});

test('deve lançar erro se primeiro argumento não for função', () => {
  assert.throws(() => {
    throttle('not a function', 100);
  }, /deve ser uma função/);
});

