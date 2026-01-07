/**
 * Cria uma versão memoizada de uma função.
 * Os resultados são cacheados baseados nos argumentos.
 * 
 * @param {Function} func - Função a ser memoizada
 * @param {Function} keyResolver - Função opcional para gerar chave de cache (padrão: JSON.stringify)
 * @param {number} maxSize - Tamanho máximo do cache (padrão: ilimitado)
 * @returns {Function} Função memoizada
 */
export function memoize(func, keyResolver = null, maxSize = null) {
  if (typeof func !== 'function') {
    throw new TypeError('O primeiro argumento deve ser uma função');
  }

  const cache = new Map();
  const getKey = keyResolver || ((...args) => JSON.stringify(args));

  function memoized(...args) {
    const key = getKey(...args);

    // Verificar cache
    if (cache.has(key)) {
      return cache.get(key);
    }

    // Executar função e cachear resultado
    const result = func.apply(this, args);
    cache.set(key, result);

    // Se há limite de tamanho e cache excedeu, remover entrada mais antiga
    if (maxSize !== null && cache.size > maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }

    return result;
  }

  // Método para limpar o cache
  memoized.clear = function() {
    cache.clear();
  };

  // Método para obter informações do cache
  memoized.getCacheInfo = function() {
    return {
      size: cache.size,
      maxSize: maxSize,
      keys: Array.from(cache.keys())
    };
  };

  return memoized;
}

