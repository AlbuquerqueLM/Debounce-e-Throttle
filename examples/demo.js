import { debounce, throttle, memoize } from '../index.js';

console.log('=== Exemplo: Debounce ===\n');

// Simular input de usuário
const debouncedSearch = debounce((query) => {
  console.log(`Buscando por: "${query}"`);
}, 500);

console.log('Simulando digitação rápida...');
debouncedSearch('a');
debouncedSearch('ab');
debouncedSearch('abc');
debouncedSearch('abcd');
// Apenas a última chamada será executada após 500ms

setTimeout(() => {
  console.log('\n=== Exemplo: Throttle ===\n');

  let scrollCount = 0;
  const throttledScroll = throttle(() => {
    scrollCount++;
    console.log(`Scroll event #${scrollCount} - ${new Date().toLocaleTimeString()}`);
  }, 1000);

  console.log('Simulando eventos de scroll...');
  throttledScroll();
  throttledScroll();
  throttledScroll();
  // Apenas uma execução por segundo

  setTimeout(() => {
    throttledScroll();
  }, 500);

  setTimeout(() => {
    console.log('\n=== Exemplo: Memoization ===\n');

    let calculationCount = 0;
    const expensiveCalculation = memoize((n) => {
      calculationCount++;
      console.log(`Calculando pela ${calculationCount}ª vez...`);
      // Simular cálculo custoso
      return n * n * n;
    });

    console.log('Primeira chamada com 5:');
    console.log('Resultado:', expensiveCalculation(5));

    console.log('\nSegunda chamada com 5 (deve usar cache):');
    console.log('Resultado:', expensiveCalculation(5));

    console.log('\nChamada com 10:');
    console.log('Resultado:', expensiveCalculation(10));

    console.log('\nTerceira chamada com 5 (deve usar cache):');
    console.log('Resultado:', expensiveCalculation(5));

    console.log('\nInformações do cache:');
    console.log(expensiveCalculation.getCacheInfo());
  }, 2000);
}, 600);

