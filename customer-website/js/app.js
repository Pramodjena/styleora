import {getProducts,getCategories} from "./api.js";
import {displayProducts} from "./products.js";
import {addToCart,updateCartCount} from "./cart-store.js";
let products=[];
const search=document.getElementById("searchInput"),category=document.getElementById("categoryFilter"),price=document.getElementById("priceFilter"),sort=document.getElementById("sortFilter"),box=document.getElementById("productContainer");
function filterProducts(){
 let result=[...products],q=search.value.trim().toLowerCase();
 if(q) result=result.filter(p=>p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q));
 if(category.value!=="All") result=result.filter(p=>p.category===category.value);
 if(price.value!=="All") result=result.filter(p=>Number(p.price)<=Number(price.value));
 if(sort.value==="low") result.sort((a,b)=>a.price-b.price);
 if(sort.value==="high") result.sort((a,b)=>b.price-a.price);
 displayProducts(result);
}
async function init(){
 updateCartCount();
 try{
  const [items,cats]=await Promise.all([getProducts(),getCategories()]);
  products=items;
  cats.forEach(c=>{const o=document.createElement("option");o.value=c.name;o.textContent=c.name;category.appendChild(o);});
  displayProducts(products);
 }catch(e){console.error(e);box.innerHTML='<div class="error-state">API not available. Start JSON Server and refresh.</div>';}
}
[search,category,price,sort].forEach(el=>el.addEventListener(el===search?"input":"change",filterProducts));
document.getElementById("resetFilters").addEventListener("click",()=>{search.value="";category.value="All";price.value="All";sort.value="default";filterProducts();});
document.querySelectorAll("[data-category]").forEach(a=>a.addEventListener("click",()=>{category.value=a.dataset.category;filterProducts();}));
box.addEventListener("click",e=>{
 const btn=e.target.closest("[data-add]");if(!btn)return;
 const p=products.find(item=>item.id===btn.dataset.add);
 try{addToCart(p);btn.textContent="ADDED ✓";setTimeout(()=>btn.textContent="ADD TO CART",900);}
 catch(err){alert(err.message);}
});
init();
