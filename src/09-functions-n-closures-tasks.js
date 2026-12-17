function getComposition(f, g) {
  return (x) => f(g(x));
}

function getPowerFunction(exponent) {
  return (x) => x ** exponent;
}

function getPolynom(...coeffs) {
  if (coeffs.length === 0) return null;
  return (x) => coeffs.reduce((acc, coeff) => acc * x + coeff, 0);
}

function memoize(func) {
  let hasCache = false;
  let cached;
  return (...args) => {
    if (!hasCache) {
      cached = func(...args);
      hasCache = true;
    }
    return cached;
  };
}

function retry(func, attempts) {
  return (...args) => {
    for (let i = 0; i <= attempts; i += 1) {
      try {
        return func(...args);
      } catch (err) {
        if (i === attempts) {
          throw err;
        }
      }
    }
    return undefined;
  };
}

function logger(func, logFunc) {
  return (...args) => {
    const formattedArgs = args.map((arg) => JSON.stringify(arg)).join(',');
    const callSignature = `${func.name}(${formattedArgs})`;
    logFunc(`${callSignature} starts`);
    const result = func(...args);
    logFunc(`${callSignature} ends`);
    return result;
  };
}

function partialUsingArguments(fn, ...args1) {
  return (...args2) => fn(...args1, ...args2);
}

function getIdGeneratorFunction(startFrom) {
  let current = startFrom;
  return () => {
    const value = current;
    current += 1;
    return value;
  };
}

module.exports = {
  getComposition,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};
