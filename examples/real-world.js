import { debounce, throttle, memoize } from '../index.js';

console.log('=== Exemplos do Mundo Real ===\n');

// 1. Busca em tempo real (debounce)
console.log('1. Busca em tempo real com debounce:');
const searchInput = debounce((query) => {
  if (query.length > 0) {
    console.log(`  Fazendo busca por: "${query}"`);
  }
}, 300);

// Simular digitação
['j', 'ja', 'jav', 'java', 'javas', 'javasc', 'javascr', 'javascri', 'javascrip', 'javascript'].forEach((char, i) => {
  setTimeout(() => {
    searchInput(char);
  }, i * 100);
});

// 2. Scroll infinito (throttle)
setTimeout(() => {
  console.log('\n2. Scroll infinito com throttle:');
  let page = 1;
  const loadMore = throttle(() => {
    console.log(`  Carregando página ${page++}`);
  }, 1000);

  // Simular scroll rápido
  for (let i = 0; i < 5; i++) {
    setTimeout(() => loadMore(), i * 200);
  }
}, 1500);

// 3. Cálculo de Fibonacci com memoization
setTimeout(() => {
  console.log('\n3. Fibonacci com memoization:');
  
  let callCount = 0;
  const fibonacci = memoize((n) => {
    callCount++;
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  });

  console.log('  Calculando fibonacci(10):');
  const result = fibonacci(10);
  console.log(`  Resultado: ${result}`);
  console.log(`  Chamadas da função: ${callCount}`);
  console.log(`  (Sem memoization seriam 177 chamadas!)`);
}, 3000);

