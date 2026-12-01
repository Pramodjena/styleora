import {getProductById} from "./api.js";
import {addToCart,formatPrice,updateCartCount} from "./cart-store.js";
const box=document.getElementById("productDetail");
async function init(){
 updateCartCount();
 const id=new URLSearchParams(location.search).get("id");
 if(!id){box.textContent="No product selected. Return to the store.";return;}
 try{
  const p=await getProductById(id);
  box.innerHTML=`<div class="detail-layout"><img class="detail-image" src="${p.image}" alt="${p.name}">
  <section class="detail-copy"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p>${p.description}</p><div class="detail-price">${formatPrice(p.price)}</div><p class="stock-note">${p.stock} pieces available</p><button id="addDetail" class="primary" ${p.stock<1?"disabled":""}>Add to cart</button></section></div>`;
  document.getElementById("addDetail").addEventListener("click",()=>{try{addToCart(p);updateCartCount();alert("Product added to cart!");}catch(e){alert(e.message);}});
 }catch(e){box.textContent="Could not load product. Check that the API is running.";}
}
init();
