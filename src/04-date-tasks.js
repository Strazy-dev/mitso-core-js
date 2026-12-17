function parseDataFromRfc2822(value) {
  return new Date(value);
}

function parseDataFromIso8601(value) {
  return new Date(value);
}

function isLeapYear(date) {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function timeSpanToString(startDate, endDate) {
  let diff = endDate.getTime() - startDate.getTime();
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  const ms = diff % 1000;
  const pad = (n, len = 2) => String(n).padStart(len, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms, 3)}`;
}

function angleBetweenClockHands(date) {
  const d = new Date(date);
  const hours = d.getUTCHours() % 12;
  const minutes = d.getUTCMinutes();
  const angle = Math.abs(0.5 * (60 * hours - 11 * minutes));
  const minAngle = Math.min(angle, 360 - angle);
  return (minAngle * Math.PI) / 180;
}

function getDay(day, isLeap) {
  const months = [
    ['January', 31],
    ['February', isLeap ? 29 : 28],
    ['March', 31],
    ['April', 30],
    ['May', 31],
    ['June', 30],
    ['July', 31],
    ['August', 31],
    ['September', 30],
    ['October', 31],
    ['November', 30],
    ['December', 31],
  ];
  let remaining = day;
  for (let i = 0; i < months.length; i += 1) {
    const [name, days] = months[i];
    if (remaining <= days) {
      return `${name}, ${remaining}`;
    }
    remaining -= days;
  }
  return '';
}

module.exports = {
  parseDataFromRfc2822,
  parseDataFromIso8601,
  isLeapYear,
  timeSpanToString,
  angleBetweenClockHands,
  getDay,
};
