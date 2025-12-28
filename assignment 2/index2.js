/**
 * calculate - perform basic arithmetic on two numbers using a switch
 * @param {number} a - first operand
 * @param {number} b - second operand
 * @param {string} op - operator: '+', '-', '*', '/' or words 'add','subtract','multiply','divide'
 * @returns {number} result of operation
 * @throws {Error} on invalid operator or division by zero
 */
function calculate(a, b, op) {
	switch (op) {
		case '+':
		case 'add':
			return a + b;

		case '-':
		case 'subtract':
		case 'sub':
			return a - b;

		case '*':
		case 'x':
		case 'multiply':
			return a * b;

		case '/':
		case 'divide':
			if (b === 0) {
				throw new Error('Division by zero');
			}
			return a / b;

		default:
			throw new Error('Invalid operator: ' + op);
	}
}

// Example usage (uncomment to run):
if (require.main === module) {
	try {
		console.log('10 + 5 =', calculate(10, 5, '+'));
		console.log('10 - 5 =', calculate(10, 5, '-'));
		console.log('10 * 5 =', calculate(10, 5, '*'));
		console.log('10 / 5 =', calculate(10, 5, '/'));
	} catch (err) {
		console.error('Error:', err.message);
	}
}

// Export for reuse
module.exports = { calculate };

