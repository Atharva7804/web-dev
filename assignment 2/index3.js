
function findTax(salary) {
  if (typeof salary !== 'number' || Number.isNaN(salary)) {
    throw new TypeError('salary must be a number');
  }
  if (salary <= 0) return 0;

  let rate = 0;
  switch (true) {
    case salary <= 500000:
      rate = 0;
      break;
    case salary <= 1000000:
      rate = 0.10;
      break;
    case salary <= 1500000:
      rate = 0.20;
      break;
    default:
      rate = 0.30;
  }

  return salary * rate;
}


if (require.main === module) {
  [400000, 750000, 1250000, 2000000].forEach(s => {
    console.log(`salary: ${s} => tax: ${findTax(s)}`);
  });
}

module.exports = { findTax };
