/**
 * Cria uma versão "throttled" de uma função.
 * A função será executada no máximo uma vez por período.
 * 
 * @param {Function} func - Função a ser throttled
 * @param {number} limit - Limite de tempo em milissegundos
 * @param {Object} options - Opções de configuração
 * @param {boolean} options.leading - Executar no início do período (padrão: true)
 * @param {boolean} options.trailing - Executar no fim do período (padrão: true)
 * @returns {Function} Função throttled
 */
export function throttle(func, limit = 300, options = {}) {
  if (typeof func !== 'function') {
    throw new TypeError('O primeiro argumento deve ser uma função');
  }

  const { leading = true, trailing = true } = options;
  let timeoutId = null;
  let lastExecTime = 0;
  let lastArgs = null;
  let result;

  function throttled(...args) {
    const now = Date.now();
    lastArgs = args;

    // Se leading e já passou o limite, executar imediatamente
    if (leading && (now - lastExecTime >= limit)) {
      lastExecTime = now;
      result = func.apply(this, args);
      return result;
    }

    // Se não há timeout pendente
    if (timeoutId === null) {
      if (trailing) {
        // Configurar timeout para executar no fim do período
        timeoutId = setTimeout(() => {
          lastExecTime = Date.now();
          timeoutId = null;
          if (lastArgs !== null) {
            result = func.apply(this, lastArgs);
            lastArgs = null;
          }
        }, limit - (now - lastExecTime));
      }
    }

    return result;
  }

  // Método para cancelar o throttle pendente
  throttled.cancel = function() {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
      lastArgs = null;
    }
  };

  return throttled;
}

