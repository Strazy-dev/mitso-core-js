function willYouMarryMe(isPositiveAnswer) {
  return new Promise((resolve, reject) => {
    if (typeof isPositiveAnswer !== 'boolean') {
      reject(new Error('Wrong parameter is passed! Ask her again.'));
    } else if (isPositiveAnswer) {
      resolve('Hooray!!! She said "Yes"!');
    } else {
      resolve('Oh no, she said "No".');
    }
  });
}

function processAllPromises(array) {
  return Promise.all(array);
}

function getFastestPromise(array) {
  return Promise.race(array);
}

function chainPromises(array, action) {
  return new Promise((resolve) => {
    const results = [];
    let settled = 0;

    if (array.length === 0) {
      resolve(undefined);
      return;
    }

    array.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = { fulfilled: true, value };
        })
        .catch(() => {
          results[index] = { fulfilled: false };
        })
        .then(() => {
          settled += 1;
          if (settled === array.length) {
            const values = results
              .filter((item) => item.fulfilled)
              .map((item) => item.value);
            resolve(values.length > 0 ? values.reduce(action) : undefined);
          }
        });
    });
  });
}

module.exports = {
  willYouMarryMe,
  processAllPromises,
  getFastestPromise,
  chainPromises,
};
