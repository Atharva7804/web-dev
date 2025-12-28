
function sumDigitProducts(n1, n2) {
  if (typeof n1 !== 'number' || typeof n2 !== 'number' || !Number.isFinite(n1) || !Number.isFinite(n2)) {
    throw new TypeError('Both arguments must be finite numbers');
  }

  const a = String(Math.abs(Math.trunc(n1))).split('').reverse();
  const b = String(Math.abs(Math.trunc(n2))).split('').reverse();
  const maxLen = Math.max(a.length, b.length);
  let sum = 0;

  for (let i = 0; i < maxLen; i++) {
    const da = i < a.length ? Number(a[i]) : 0;
    const db = i < b.length ? Number(b[i]) : 0;
    sum += da * db;
  }

  return sum;
}

if (require.main === module) {
  console.log(sumDigitProducts(6, 34));    // 24
  console.log(sumDigitProducts(123, 45));  // 23
}

//module.exports = { sumDigitProducts };
