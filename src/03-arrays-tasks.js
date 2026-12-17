function findElement(arr, value) {
  return arr.indexOf(value);
}

function generateOdds(len) {
  return Array.from({ length: len }, (_, i) => i * 2 + 1);
}

function doubleArray(arr) {
  return arr.concat(arr);
}

function getArrayOfPositives(arr) {
  return arr.filter((item) => typeof item === 'number' && item > 0);
}

function getArrayOfStrings(arr) {
  return arr.filter((item) => typeof item === 'string');
}

function removeFalsyValues(arr) {
  return arr.filter(Boolean);
}

function getUpperCaseStrings(arr) {
  return arr.map((item) => item.toUpperCase());
}

function getStringsLength(arr) {
  return arr.map((item) => item.length);
}

function insertItem(arr, item, index) {
  return arr.splice(index, 0, item);
}

function getHead(arr, n) {
  return arr.slice(0, n);
}

function getTail(arr, n) {
  return arr.slice(-n);
}

function toCsvText(arr) {
  return arr.map((row) => row.join(',')).join('\n');
}

function toArrayOfSquares(arr) {
  return arr.map((item) => item * item);
}

function getMovingSum(arr) {
  return arr.reduce((acc, item) => {
    const prev = acc.length > 0 ? acc[acc.length - 1] : 0;
    acc.push(prev + item);
    return acc;
  }, []);
}

function getSecondItems(arr) {
  return arr.filter((_, index) => index % 2 === 1);
}

function propagateItemsByPositionIndex(arr) {
  return arr.flatMap((item, index) => Array(index + 1).fill(item));
}

function get3TopItems(arr) {
  return [...arr].sort((a, b) => b - a).slice(0, 3);
}

function getPositivesCount(arr) {
  return arr.filter((item) => typeof item === 'number' && item > 0).length;
}

function sortDigitNamesByNumericOrder(arr) {
  const digits = [
    'zero',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
  ];
  return arr.sort((a, b) => digits.indexOf(a) - digits.indexOf(b));
}

function getItemsSum(arr) {
  return arr.reduce((sum, item) => sum + item, 0);
}

function getFalsyValuesCount(arr) {
  return arr.filter((item) => !item).length;
}

function findAllOccurrences(arr, item) {
  return arr.filter((el) => el === item).length;
}

function toStringList(arr) {
  return arr.join(',');
}

function sortCitiesArray(arr) {
  return arr.sort((a, b) => (
    a.country.localeCompare(b.country) || a.city.localeCompare(b.city)
  ));
}

function getIdentityMatrix(n) {
  return Array.from({ length: n }, (_, i) => (
    Array.from({ length: n }, (__, j) => (i === j ? 1 : 0))
  ));
}

function getIntervalArray(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function distinct(arr) {
  return [...new Set(arr)];
}

function group(array, keySelector, valueSelector) {
  return array.reduce((map, item) => {
    const key = keySelector(item);
    const value = valueSelector(item);
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(value);
    return map;
  }, new Map());
}

function selectMany(arr, childrenSelector) {
  return arr.flatMap(childrenSelector);
}

function getElementByIndexes(arr, indexes) {
  return indexes.reduce((current, idx) => current[idx], arr);
}

function swapHeadAndTail(arr) {
  const half = Math.floor(arr.length / 2);
  const head = arr.slice(0, half);
  const tail = arr.slice(arr.length - half);
  const middle = arr.slice(half, arr.length - half);
  return tail.concat(middle, head);
}

module.exports = {
  findElement,
  generateOdds,
  doubleArray,
  getArrayOfPositives,
  getArrayOfStrings,
  removeFalsyValues,
  getUpperCaseStrings,
  getStringsLength,
  insertItem,
  getHead,
  getTail,
  toCsvText,
  toStringList,
  toArrayOfSquares,
  getMovingSum,
  getSecondItems,
  propagateItemsByPositionIndex,
  get3TopItems,
  getPositivesCount,
  sortDigitNamesByNumericOrder,
  getItemsSum,
  getFalsyValuesCount,
  findAllOccurrences,
  sortCitiesArray,
  getIdentityMatrix,
  getIntervalArray,
  distinct,
  group,
  selectMany,
  getElementByIndexes,
  swapHeadAndTail,
};
