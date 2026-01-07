# Debounce & Throttle Toolkit

Trabalhando com eventos no JavaScript, sempre me deparei com situações onde funções eram chamadas muitas vezes seguidas - como em scroll, resize ou input de usuário. Isso causava problemas de performance e comportamentos indesejados. Precisava de uma forma simples de controlar a frequência de execução dessas funções.

Então, criei uma biblioteca pequena e focada que implementa três técnicas essenciais: debounce, throttle e memoization. São funções utilitárias que uso constantemente nos meus projetos para otimizar performance e melhorar a experiência do usuário.

## O Conceito Técnico

O projeto demonstra três padrões importantes de otimização:

- **Debounce**: Adia a execução de uma função até que um período de inatividade passe. Útil para eventos que disparam muitas vezes (como input de texto)
- **Throttle**: Limita a execução de uma função a no máximo uma vez por período. Útil para eventos contínuos (como scroll)
- **Memoization**: Cacheia resultados de funções baseado nos argumentos. Útil para funções custosas que são chamadas repetidamente

## Como Usar

```javascript
import { debounce, throttle, memoize } from './index.js';

// Debounce: executa apenas após 300ms de inatividade
const debouncedSearch = debounce((query) => {
  console.log('Buscando:', query);
}, 300);

// Throttle: executa no máximo uma vez por segundo
const throttledScroll = throttle(() => {
  console.log('Scroll event');
}, 1000);

// Memoization: cacheia resultados
const expensiveCalculation = memoize((n) => {
  console.log('Calculando...');
  return n * n * n;
});

expensiveCalculation(5); // Calcula
expensiveCalculation(5); // Retorna do cache
```

## Estrutura

- `debounce.js`: Implementação de debounce
- `throttle.js`: Implementação de throttle
- `memoize.js`: Implementação de memoization
- `index.js`: Exporta todas as funções
- `examples/`: Exemplos práticos
- `tests/`: Testes unitários

## Testes

Incluí testes que validam o comportamento de cada função: timing correto, cancelamento, limpeza de cache e casos extremos.

