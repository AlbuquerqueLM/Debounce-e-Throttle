/**
 * Cria uma versão "debounced" de uma função.
 * A função só será executada após um período de inatividade.
 * 
 * @param {Function} func - Função a ser debounced
 * @param {number} wait - Tempo de espera em milissegundos
 * @param {boolean} immediate - Se true, executa imediatamente na primeira chamada
 * @returns {Function} Função debounced
 */
export function debounce(func, wait = 300, immediate = false) {
  if (typeof func !== 'function') {
    throw new TypeError('O primeiro argumento deve ser uma função');
  }

  let timeoutId = null;
  let result;

  function debounced(...args) {
    const callNow = immediate && timeoutId === null;

    // Limpar timeout anterior
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    // Configurar novo timeout
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        result = func.apply(this, args);
      }
    }, wait);

    // Se immediate e primeira chamada, executar agora
    if (callNow) {
      result = func.apply(this, args);
    }

    return result;
  }

  // Método para cancelar o debounce pendente
  debounced.cancel = function() {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}

