import {getCart,cartTotal,itemCount,formatPrice} from "./cart-store.js";
const cart=getCart(),form=document.getElementById("checkoutForm"),summary=document.getElementById("checkoutSummary");
if(!cart.length){form.innerHTML='<h3>Your cart is empty</h3><a href="index.html">Explore products</a>';}
else{
 const sub=cartTotal(cart),delivery=sub>=1500?0:49,total=sub+delivery;
 summary.innerHTML=`<h3>Order summary</h3><div class="summary-row"><span>Items (${itemCount(cart)})</span><b>${formatPrice(sub)}</b></div><div class="summary-row"><span>Delivery</span><b>${delivery?formatPrice(delivery):"FREE"}</b></div><div class="summary-row total"><span>Total</span><b>${formatPrice(total)}</b></div>`;
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const customer=Object.fromEntries(new FormData(form).entries());sessionStorage.setItem("styleoraCheckout",JSON.stringify({customer}));location.href="payment.html";});
}
