import {getCart,cartTotal,itemCount,formatPrice,clearCart} from "./cart-store.js";
import {createOrder} from "./api.js";
const cart=getCart(),checkout=JSON.parse(sessionStorage.getItem("styleoraCheckout")||"null"),form=document.getElementById("paymentForm"),summary=document.getElementById("paymentSummary"),button=document.getElementById("placeOrderButton");
if(!cart.length||!checkout){form.innerHTML='<h3>Checkout information missing</h3><p>Return to your cart and complete delivery details.</p><a href="cart.html">Back to cart</a>';}
else{
 const sub=cartTotal(cart),delivery=sub>=1500?0:49,total=sub+delivery;
 summary.innerHTML=`<h3>Final order summary</h3><div class="summary-row"><span>Items (${itemCount(cart)})</span><b>${formatPrice(sub)}</b></div><div class="summary-row"><span>Delivery</span><b>${delivery?formatPrice(delivery):"FREE"}</b></div><div class="summary-row total"><span>Total</span><b>${formatPrice(total)}</b></div>`;
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(button.disabled)return;
  const paymentMethod=new FormData(form).get("paymentMethod");
  const order={customer:checkout.customer,items:cart,subtotal:sub,delivery,total,paymentMethod,paymentStatus:paymentMethod==="Cash on Delivery"?"Pending":"Demo Successful",orderStatus:"Placed",createdAt:new Date().toISOString()};
  button.disabled=true;button.textContent="Saving order…";
  try{const saved=await createOrder(order);sessionStorage.setItem("styleoraLastOrder",JSON.stringify(saved));clearCart();sessionStorage.removeItem("styleoraCheckout");location.href=`success.html?id=${encodeURIComponent(saved.id)}`;}
  catch(err){console.error(err);alert("Could not save order. Check JSON Server and retry.");button.disabled=false;button.textContent="Place demo order";}
 });
}
