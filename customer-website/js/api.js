const API_URL = "http://localhost:3000";
export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);
  if (!response.ok) throw new Error("Unable to fetch products");
  return response.json();
}
export async function getProductById(id) {
  const response = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error("Product not found");
  return response.json();
}
export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) throw new Error("Unable to fetch categories");
  return response.json();
}
export async function createOrder(order) {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST", headers: {"Content-Type":"application/json"},
    body: JSON.stringify(order)
  });
  if (!response.ok) throw new Error("Order save failed");
  return response.json();
}
