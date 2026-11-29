const BM_WA="https://wa.me/message/UU6PP6IDHHCJI1",bmProducts=window.BUDGET_MART_PRODUCTS||[];
const money=n=>n>0?"₦"+Number(n).toLocaleString("en-NG"):"Ask for price";
function getCart(){try{return JSON.parse(localStorage.getItem("bm_cart")||"[]")}catch(e){return[]}}
function saveCart(c){localStorage.setItem("bm_cart",JSON.stringify(c));updateCount()}
function updateCount(){let e=document.getElementById("cart-count");if(e)e.textContent=getCart().reduce((a,x)=>a+x.qty,0)}
function addToCart(id,qty=1){let c=getCart(),x=c.find(p=>p.id===id);if(x)x.qty+=qty;else c.push({id,qty});saveCart(c);alert("Added to your bag.")}
function imgMarkup(p,cls="product-photo"){return `<div class="${cls}">${p.image?`<img src="${p.image}" alt="${p.name}">`:"Product photo coming soon"}</div>`}
function productCard(p){return `<article class="product-card">${imgMarkup(p)}<div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><div class="price">${money(p.price)}</div><div class="card-actions"><a class="btn" href="product.html?id=${encodeURIComponent(p.id)}">View details</a><button class="btn btn-dark" onclick="addToCart('${p.id}')">Add to bag</button></div></div></article>`}
function orderText(c){let lines=["Hello Budget Mart & Beauty Hub, I would like to order:"];let total=0;c.forEach(x=>{let p=bmProducts.find(y=>y.id===x.id);if(p){lines.push(`${p.name} × ${x.qty} — ${p.price>0?money(p.price*x.qty):"price confirmation needed"}`);if(p.price>0)total+=p.price*x.qty}});lines.push(total?`Listed subtotal: ${money(total)} (please confirm availability and delivery).`:"Please confirm current prices and availability.");return lines.join("\n")}
function checkout(){let c=getCart();if(!c.length){alert("Your bag is empty.");return}let msg=orderText(c);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(msg).then(()=>alert("Order summary copied. WhatsApp will open next; paste the summary into the chat to send your order."),()=>alert("WhatsApp will open. Please copy your order summary from the bag page."))}else{alert("WhatsApp will open. Please copy your order summary from the bag page.")}window.open(BM_WA,"_blank")}
updateCount();
