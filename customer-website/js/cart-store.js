const KEY = "styleoraCart";
export function getCart() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
export function saveCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  updateCartCount(cart);
}
export function addToCart(product) {
  const cart = getCart();
  const found = cart.find(item => item.id === product.id);
  if (found) {
    if (found.quantity >= Number(product.stock)) throw new Error("Available stock limit reached.");
    found.quantity += 1;
  } else {
    if (Number(product.stock) < 1) throw new Error("Product is out of stock.");
    cart.push({...product, quantity:1});
  }
  saveCart(cart);
  return cart;
}
export function updateQuantity(id, delta) {
  const cart = getCart();
  const item = cart.find(p => p.id === id);
  if (!item) return cart;
  const next = item.quantity + delta;
  if (next < 1) return cart;
  if (next > Number(item.stock)) throw new Error("Quantity cannot exceed available stock.");
  item.quantity = next;
  saveCart(cart);
  return cart;
}
export function removeFromCart(id) {
  const cart = getCart().filter(p => p.id !== id);
  saveCart(cart);
  return cart;
}
export function clearCart() {
  localStorage.removeItem(KEY);
  updateCartCount([]);
}
export function cartTotal(cart) {
  return cart.reduce((sum,item) => sum + Number(item.price)*item.quantity, 0);
}
export function itemCount(cart) {
  return cart.reduce((sum,item) => sum + item.quantity, 0);
}
export function formatPrice(value) {
  return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
}
export function updateCartCount(cart=getCart()) {
  const el=document.getElementById("cartCount");
  if(el) el.textContent=itemCount(cart);
}
