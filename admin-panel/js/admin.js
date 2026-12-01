import { API_BASE_URL } from "./config.js";
const DEMO_EMAIL = "admin@styleora.demo";
const DEMO_PASSWORD = "Styleora@123";
const $ = (id) => document.getElementById(id);
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const escapeHTML = (value="") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[c]));
let products = [], orders = [];

async function api(path, options={}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  if (response.status === 204) return null;
  return response.json();
}
function notify(message, bad=false) {
  const el=$("notice"); el.textContent=message; el.classList.toggle("bad",bad); el.classList.remove("hidden");
  window.setTimeout(()=>el.classList.add("hidden"),3500);
}
function showView(name) {
  document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
  $(`${name}View`).classList.remove("hidden");
  document.querySelectorAll(".nav[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  $("pageTitle").textContent = name[0].toUpperCase()+name.slice(1);
}
async function loadData() {
  [products,orders]=await Promise.all([api("/products"),api("/orders?_sort=createdAt&_order=desc")]);
  renderOverview(); renderProducts(); renderOrders();
}
function renderOverview(){
  $("productCount").textContent=products.length; $("orderCount").textContent=orders.length;
  $("pendingCount").textContent=orders.filter(o=>!['Delivered','Cancelled'].includes(o.orderStatus)).length;
  $("orderValue").textContent=money(orders.reduce((sum,o)=>sum+Number(o.total||0),0));
  const recent=orders.slice(0,5); $("recentOrders").innerHTML=recent.length?orderTable(recent,false):'<p class="muted">No orders yet. Place a test order from the customer website.</p>';
}
function renderProducts(){
  $("productTable").innerHTML=products.length?`<table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>${products.map(p=>`<tr><td><div style="display:flex;align-items:center;gap:10px"><img src="${escapeHTML(p.image)}" alt=""><span><b>${escapeHTML(p.name)}</b><span class="sub">ID: ${escapeHTML(p.id)}</span></span></div></td><td>${escapeHTML(p.category)}</td><td>${money(p.price)}</td><td>${Number(p.stock||0)}</td><td><div class="actions"><button class="small-btn" data-edit="${escapeHTML(p.id)}">Edit</button><button class="small-btn danger" data-delete="${escapeHTML(p.id)}">Delete</button></div></td></tr>`).join("")}</tbody></table>`:'<p class="muted">No products found.</p>';
}
function orderTable(list,withActions=true){
 return `<table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th>${withActions?'<th>Update</th>':''}</tr></thead><tbody>${list.map(o=>`<tr><td><b>#${escapeHTML(o.id)}</b><span class="sub">${(o.items||[]).length} item(s)</span></td><td>${escapeHTML(o.customer?.name||'Customer')}<span class="sub">${escapeHTML(o.customer?.phone||'')}</span></td><td>${o.createdAt?new Date(o.createdAt).toLocaleDateString('en-IN'):'—'}</td><td>${money(o.total)}</td><td>${escapeHTML(o.paymentMethod||'—')}</td><td>${escapeHTML(o.orderStatus||'Placed')}</td>${withActions?`<td><select class="status-select" data-status="${escapeHTML(o.id)}">${['Placed','Processing','Shipped','Delivered','Cancelled'].map(s=>`<option ${s===(o.orderStatus||'Placed')?'selected':''}>${s}</option>`).join('')}</select></td>`:''}</tr>`).join('')}</tbody></table>`;
}
function renderOrders(){ $("ordersTable").innerHTML=orders.length?orderTable(orders,true):'<p class="muted">No orders available.</p>'; }
function openProductDialog(product=null){
  $("productForm").reset(); $("productId").value=product?.id||""; $("dialogTitle").textContent=product?"Edit product":"Add product";
  $("productName").value=product?.name||""; $("productCategory").value=product?.category||"Men";
  $("productPrice").value=product?.price??""; $("productOldPrice").value=product?.oldPrice??""; $("productStock").value=product?.stock??0;
  $("productImage").value=product?.image||""; $("productDescription").value=product?.description||""; $("productDialog").showModal();
}
$("loginForm").addEventListener("submit",async e=>{
 e.preventDefault(); if($("adminEmail").value===DEMO_EMAIL && $("adminPassword").value===DEMO_PASSWORD){
  sessionStorage.setItem("styleoraAdminDemo","yes"); $("loginView").classList.add("hidden"); $("appView").classList.remove("hidden");
  try{await loadData();}catch(err){notify(err.message,true);}
 }else{$("loginError").textContent="Incorrect demo credentials.";}
});
if(sessionStorage.getItem("styleoraAdminDemo")==="yes"){$("loginView").classList.add("hidden");$("appView").classList.remove("hidden");loadData().catch(e=>notify(e.message,true));}
$("logoutButton").addEventListener("click",()=>{sessionStorage.removeItem("styleoraAdminDemo");location.reload();});
document.querySelectorAll(".nav[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
$("addProductButton").addEventListener("click",()=>openProductDialog());
$("closeDialog").addEventListener("click",()=>$("productDialog").close()); $("cancelDialog").addEventListener("click",()=>$("productDialog").close());
$("productTable").addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit]")?.dataset.edit, del=e.target.closest("[data-delete]")?.dataset.delete;
 if(edit){const p=products.find(x=>String(x.id)===String(edit));if(p)openProductDialog(p);}
 if(del && confirm("Delete this product? This cannot be undone.")){try{await api(`/products/${encodeURIComponent(del)}`,{method:"DELETE"});await loadData();notify("Product deleted.");}catch(err){notify(err.message,true);}}
});
$("productForm").addEventListener("submit",async e=>{
 e.preventDefault(); const id=$("productId").value;
 const product={name:$("productName").value.trim(),category:$("productCategory").value,price:Number($("productPrice").value),oldPrice:Number($("productOldPrice").value),stock:Number($("productStock").value),image:$("productImage").value.trim(),description:$("productDescription").value.trim()};
 try{if(id)await api(`/products/${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify(product)});else await api("/products",{method:"POST",body:JSON.stringify({...product,id:String(Date.now())})});
  $("productDialog").close();await loadData();notify(id?"Product updated successfully.":"Product added successfully.");
 }catch(err){notify(err.message,true);}
});
$("ordersTable").addEventListener("change",async e=>{
 const id=e.target.dataset.status;if(!id)return;
 try{await api(`/orders/${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify({orderStatus:e.target.value})});await loadData();notify(`Order #${id} updated.`);}catch(err){notify(err.message,true);}
});
$("refreshOrders").addEventListener("click",()=>loadData().then(()=>notify("Orders refreshed.")).catch(e=>notify(e.message,true)));
