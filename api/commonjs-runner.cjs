// CommonJS imports another CommonJS module using require().
const { formatPrice, calculateDiscount } = require("./commonjs-demo.cjs");
console.log("Formatted price:", formatPrice(1499));
console.log("Discount:", calculateDiscount(1999, 1499) + "%");
