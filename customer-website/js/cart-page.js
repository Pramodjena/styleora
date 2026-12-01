import {getCart,updateQuantity,removeFromCart,cartTotal,itemCount,formatPrice,updateCartCount} from "./cart-store.js";
const root=document.getElementById("cartContent");
function render(){
 const cart=getCart();updateCartCount(cart);document.getElementById("cartItemCount").textContent=`${itemCount(cart)} item(s)`;
 if(!cart.length){root.innerHTML='<div class="empty-cart"><h3>Your bag is empty</h3><p>Add products from our collection.</p><a class="primary link-button" href="index.html">Explore products</a></div>';return;}
 const sub=cartTotal(cart),delivery=sub>=1500?0:49,total=sub+delivery;
 root.innerHTML=`<div class="cart-layout"><section class="cart-list">${cart.map(p=>`<article class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category} · ${formatPrice(p.price)} each</p><div class="quantity-control"><button data-dec="${p.id}">−</button><b>${p.quantity}</b><button data-inc="${p.id}">+</button></div><button class="remove-button" data-remove="${p.id}">Remove</button></div><b>${formatPrice(p.price*p.quantity)}</b></article>`).join("")}</section>
 <aside class="panel"><h3>Price details</h3><div class="summary-row"><span>Subtotal</span><b>${formatPrice(sub)}</b></div><div class="summary-row"><span>Delivery</span><b>${delivery?formatPrice(delivery):"FREE"}</b></div><div class="summary-row total"><span>Total</span><b>${formatPrice(total)}</b></div><a class="primary link-button" href="checkout.html">Proceed to checkout →</a></aside></div>`;
}
root.addEventListener("click",e=>{
 const inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-remove]");
 try{if(inc)updateQuantity(inc.dataset.inc,1);if(dec)updateQuantity(dec.dataset.dec,-1);if(rem)removeFromCart(rem.dataset.remove);render();}
 catch(err){alert(err.message);}
});
render();
