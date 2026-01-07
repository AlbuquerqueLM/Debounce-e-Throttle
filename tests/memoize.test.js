import { test } from 'node:test';
import assert from 'node:assert';
import { memoize } from '../memoize.js';

test('deve cachear resultados baseado nos argumentos', () => {
  let callCount = 0;
  const memoized = memoize((n) => {
    callCount++;
    return n * 2;
  });

  assert.strictEqual(memoized(5), 10);
  assert.strictEqual(callCount, 1);

  assert.strictEqual(memoized(5), 10);
  assert.strictEqual(callCount, 1); // Não chamou novamente

  assert.strictEqual(memoized(10), 20);
  assert.strictEqual(callCount, 2); // Nova chamada com argumento diferente
});

test('deve usar keyResolver customizado', () => {
  let callCount = 0;
  const memoized = memoize((obj) => {
    callCount++;
    return obj.value;
  }, (obj) => obj.id); // Usar id como chave

  const obj1 = { id: 1, value: 10 };
  const obj2 = { id: 1, value: 20 }; // Mesmo id, valor diferente

  assert.strictEqual(memoized(obj1), 10);
  assert.strictEqual(callCount, 1);

  assert.strictEqual(memoized(obj2), 10); // Retorna cacheado (mesmo id)
  assert.strictEqual(callCount, 1);
});

test('deve respeitar limite de tamanho do cache', () => {
  const memoized = memoize((n) => n * 2, null, 2); // maxSize = 2

  memoized(1);
  memoized(2);
  memoized(3); // Deve remover entrada mais antiga (1)

  const info = memoized.getCacheInfo();
  assert.strictEqual(info.size, 2);
  assert.strictEqual(info.maxSize, 2);
});

test('deve permitir limpar cache', () => {
  let callCount = 0;
  const memoized = memoize((n) => {
    callCount++;
    return n * 2;
  });

  memoized(5);
  assert.strictEqual(callCount, 1);

  memoized.clear();
  memoized(5);
  assert.strictEqual(callCount, 2); // Chamou novamente após limpar
});

test('deve retornar informações do cache', () => {
  const memoized = memoize((n) => n * 2);

  memoized(1);
  memoized(2);
  memoized(3);

  const info = memoized.getCacheInfo();
  assert.strictEqual(info.size, 3);
  assert.strictEqual(info.maxSize, null);
  assert.strictEqual(info.keys.length, 3);
});

test('deve lançar erro se primeiro argumento não for função', () => {
  assert.throws(() => {
    memoize('not a function');
  }, /deve ser uma função/);
});

