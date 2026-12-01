// COMMONJS example for Day 3. Run: npm run commonjs-demo
const formatPrice = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const calculateDiscount = (oldPrice, price) => Math.round(((oldPrice - price) / oldPrice) * 100);

module.exports = { formatPrice, calculateDiscount };
