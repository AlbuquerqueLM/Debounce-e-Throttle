import { test } from 'node:test';
import assert from 'node:assert';
import { debounce } from '../debounce.js';

test('deve executar função após período de espera', async () => {
  let callCount = 0;
  const debounced = debounce(() => {
    callCount++;
  }, 100);

  debounced();
  assert.strictEqual(callCount, 0);

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 1);
});

test('deve cancelar execução anterior quando chamado novamente', async () => {
  let callCount = 0;
  const debounced = debounce(() => {
    callCount++;
  }, 100);

  debounced();
  debounced();
  debounced();

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 1); // Apenas a última chamada
});

test('deve executar imediatamente com opção immediate', () => {
  let callCount = 0;
  const debounced = debounce(() => {
    callCount++;
  }, 100, true);

  debounced();
  assert.strictEqual(callCount, 1); // Executou imediatamente
});

test('deve permitir cancelar execução pendente', async () => {
  let callCount = 0;
  const debounced = debounce(() => {
    callCount++;
  }, 100);

  debounced();
  debounced.cancel();

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.strictEqual(callCount, 0);
});

test('deve passar argumentos corretamente', async () => {
  let receivedArgs = null;
  const debounced = debounce((...args) => {
    receivedArgs = args;
  }, 100);

  debounced('arg1', 'arg2', 123);

  await new Promise(resolve => setTimeout(resolve, 150));
  assert.deepStrictEqual(receivedArgs, ['arg1', 'arg2', 123]);
});

test('deve lançar erro se primeiro argumento não for função', () => {
  assert.throws(() => {
    debounce('not a function', 100);
  }, /deve ser uma função/);
});

