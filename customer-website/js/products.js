import {formatPrice} from "./cart-store.js";
export function displayProducts(products) {
  const box=document.getElementById("productContainer");
  document.getElementById("resultCount").textContent=`${products.length} product(s) found`;
  if(!products.length){box.innerHTML='<div class="empty-state">No products found. Try another search or reset filters.</div>';return;}
  box.innerHTML=products.map(p=>{
    const discount=p.oldPrice>p.price?Math.round((p.oldPrice-p.price)/p.oldPrice*100):0;
    return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(p.id)}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
    <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.description||""}</p>
    <div class="price-row"><b>${formatPrice(p.price)}</b>${p.oldPrice?`<del>${formatPrice(p.oldPrice)}</del>`:""}${discount?`<span class="discount">${discount}% OFF</span>`:""}</div>
    <button class="add-to-cart" data-add="${p.id}">ADD TO CART</button><a class="view-details" href="product.html?id=${encodeURIComponent(p.id)}">VIEW DETAILS →</a></div></article>`;
  }).join("");
}
