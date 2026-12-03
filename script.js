const products=[
{id:1,name:"Wireless Headphones",category:"Electronics",price:1499,old:1999,icon:"🎧",tag:"BESTSELLER",rating:"★ 4.8"},
{id:2,name:"Everyday Tote Bag",category:"Fashion",price:599,old:799,icon:"👜",tag:"TRENDING",rating:"★ 4.6"},
{id:3,name:"Ceramic Coffee Mug",category:"Home",price:349,old:499,icon:"☕",tag:"POPULAR",rating:"★ 4.7"},
{id:4,name:"Smart Watch",category:"Electronics",price:2299,old:2999,icon:"⌚",tag:"DEAL",rating:"★ 4.5"},
{id:5,name:"Daily Care Set",category:"Beauty",price:799,old:999,icon:"🧴",tag:"NEW",rating:"★ 4.6"},
{id:6,name:"Classic Sneakers",category:"Fashion",price:1799,old:2199,icon:"👟",tag:"TOP PICK",rating:"★ 4.7"},
{id:7,name:"Desk Lamp",category:"Home",price:899,old:1199,icon:"💡",tag:"SALE",rating:"★ 4.4"},
{id:8,name:"Portable Speaker",category:"Electronics",price:1299,old:1699,icon:"🔊",tag:"POPULAR",rating:"★ 4.6"}
];
let activeCategory="All",query="",cart={};
const rupee=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){
 const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())));
 document.getElementById("resultCount").textContent=`${list.length} product${list.length===1?"":"s"}`;
 document.getElementById("productGrid").innerHTML=list.length?list.map(p=>`<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><span aria-hidden="true">${p.icon}</span></div><div class="product-info"><div class="category">${p.category==="Home"?"Home & Living":p.category}</div><h3>${p.name}</h3><div class="rating">${p.rating} <span style="color:#969daf">· customer rating</span></div><div class="price-row"><span class="price">${rupee(p.price)}</span><span class="old-price">${rupee(p.old)}</span></div><button class="add" onclick="addToCart(${p.id})">＋ Add to cart</button></div></article>`).join(""):`<div style="grid-column:1/-1;text-align:center;padding:40px;color:#687386">No products found. Try another search.</div>`;
}
function setCategory(cat){activeCategory=cat;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===cat));renderProducts()}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setCategory(b.dataset.filter)});
document.querySelectorAll("nav [data-filter]").forEach(a=>a.addEventListener("click",()=>setCategory(a.dataset.filter)));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.getElementById("searchInput").value.trim();renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.trim();renderProducts()});
function addToCart(id){cart[id]=(cart[id]||0)+1;updateCart();notify(products.find(p=>p.id===id).name+" added to cart")}
function updateCart(){let count=Object.values(cart).reduce((a,b)=>a+b,0);document.getElementById("cartCount").textContent=count;const items=products.filter(p=>cart[p.id]);document.getElementById("cartItems").innerHTML=items.length?items.map(p=>`<div class="cart-item"><div class="cart-icon">${p.icon}</div><div class="cart-item-info"><strong>${p.name}</strong><small>${rupee(p.price)} each</small></div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${cart[p.id]}</span><button onclick="changeQty(${p.id},1)">+</button></div></div>`).join(""):`<div class="empty"><div style="font-size:42px">🛍️</div><p>Your cart is empty</p><small>Add something you like to get started.</small></div>`;document.getElementById("cartTotal").textContent=rupee(items.reduce((s,p)=>s+p.price*cart[p.id],0))}
function changeQty(id,n){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];updateCart()}
function openCart(){updateCart();document.getElementById("cartOverlay").classList.add("open")}
function closeCart(){document.getElementById("cartOverlay").classList.remove("open")}
function checkout(){if(!Object.keys(cart).length){notify("Your cart is empty — add a product first.");return}notify("Demo checkout opened. No payment was taken.");}
let toastTimer;function notify(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
renderProducts();updateCart();

// ===== Next original script block =====

(function(){
  const launcher=document.getElementById('novaChatLauncher');
  const panel=document.getElementById('novaChatPanel');
  const closeBtn=document.getElementById('novaChatClose');
  const messages=document.getElementById('novaChatMessages');
  const form=document.getElementById('novaChatForm');
  const input=document.getElementById('novaChatInput');

  function openChat(){panel.classList.add('open');launcher.setAttribute('aria-expanded','true');setTimeout(()=>input.focus(),100)}
  function closeChat(){panel.classList.remove('open');launcher.setAttribute('aria-expanded','false')}
  launcher.addEventListener('click',()=>panel.classList.contains('open')?closeChat():openChat());
  closeBtn.addEventListener('click',closeChat);

  function addMessage(text,who){
    const bubble=document.createElement('div');
    bubble.className='nova-msg '+who;
    bubble.textContent=text;
    messages.appendChild(bubble);
    messages.scrollTop=messages.scrollHeight;
  }
  // Sample orders for demonstration only. These are not real customer orders.
  const demoOrders = {
    "NC1001": {
      customer: "Demo Customer",
      item: "Wireless Headphones",
      amount: 1499,
      status: "Shipped",
      location: "Coimbatore Sorting Centre",
      eta: "14 Oct 2026",
      steps: ["Order placed", "Packed at warehouse", "Shipped", "In transit"]
    },
    "NC1002": {
      customer: "Demo Customer",
      item: "Everyday Tote Bag",
      amount: 599,
      status: "Out for delivery",
      location: "Coimbatore Delivery Hub",
      eta: "12 Oct 2026",
      steps: ["Order placed", "Packed at warehouse", "Shipped", "Out for delivery"]
    },
    "NC1003": {
      customer: "Demo Customer",
      item: "Smart Watch",
      amount: 2299,
      status: "Processing",
      location: "NovaCart Warehouse, Chennai",
      eta: "16 Oct 2026",
      steps: ["Order placed", "Payment demo confirmed", "Preparing for shipment"]
    }
  };

  function formatDemoOrder(id) {
    const order = demoOrders[id.toUpperCase()];
    if (!order) return null;
    return "📦 Demo order " + id.toUpperCase() + "\n" +
      "Product: " + order.item + "\n" +
      "Amount: ₹" + order.amount.toLocaleString("en-IN") + "\n" +
      "Status: " + order.status + "\n" +
      "Current location: " + order.location + "\n" +
      "Estimated delivery: " + order.eta + "\n" +
      "Tracking history: " + order.steps.join(" → ") + "\n\n" +
      "Note: This is sample tracking data for the NovaCart demo, not a real shipment.";
  }

  let chatStep = "start";
  let selectedOrder = null;

  function answerFor(raw) {
    const q = raw.trim().toLowerCase();

    if (/\b(ok|okay|done|that's all|thats all)\b/.test(q) && chatStep === "transaction") {
      chatStep = "complete";
      return "Thank you! 😊 Your conversation is complete. Have a great day!";
    }

    if (chatStep === "transaction") {
      if (/\b(ok|okay)\b/.test(q)) {
        chatStep = "complete";
        return "Thank you! 😊 Your conversation is complete. Have a great day!";
      }
      if (/transaction|payment|details|show|yes|continue/.test(q)) {
        chatStep = "complete";
        const order = selectedOrder;
        const amount = order ? order.amount : 1499;
        const transactionId = order && order.item === "Everyday Tote Bag"
          ? "TXN-DEMO-2002"
          : order && order.item === "Smart Watch"
            ? "TXN-DEMO-2003"
            : "TXN-DEMO-2001";
        return "💳 Demo Transaction Details\n" +
          "Transaction ID: " + transactionId + "\n" +
          "Order ID: " + (order ? order.id : "NC1001") + "\n" +
          "Payment method: UPI (demo)\n" +
          "Amount: ₹" + amount.toLocaleString("en-IN") + "\n" +
          "Transaction status: Successful (simulated)\n" +
          "Date: 12 Oct 2026\n\n" +
          "Note: These are fictional details for demonstration only. No real payment occurred.";
      }
      if (/\bok\b|\bokay\b/.test(q)) {
        chatStep = "complete";
        return "Thank you! 😊 Your conversation is complete. Have a great day!";
      }
      return "Would you like to view the demo transaction details? Type “transaction details” to continue, or “OK” to finish.";
    }

    if (chatStep === "complete") {
      return "Thank you! 😊 This conversation is complete.";
    }

    const idMatch = raw.match(/\bNC\s*-?\s*\d{4}\b/i);
    if (idMatch) {
      const orderId = idMatch[0].replace(/\s|-/g, "").toUpperCase();
      const order = demoOrders[orderId];
      if (!order) return "I couldn't find that demo order ID. Try NC1001, NC1002, or NC1003.";
      selectedOrder = { ...order, id: orderId };
      chatStep = "transaction";
      return formatDemoOrder(orderId) +
        "\n\nWould you like to see the transaction details for this order? Type “transaction details”.";
    }

    if (/order|track|tracking|purchase|my items/.test(q)) {
      return "Sure! 😊 Please enter your demo Order ID:\n• NC1001 — Wireless Headphones — ₹1,499\n• NC1002 — Everyday Tote Bag — ₹599\n• NC1003 — Smart Watch — ₹2,299\n\nThese are fictional sample orders.";
    }
    if (/transaction|payment|details/.test(q)) {
      return "Please enter your demo Order ID first (NC1001, NC1002, or NC1003). Then I can show the matching fictional transaction details.";
    }
    if (/hello|hi\b|hey|good morning|good evening/.test(q)) {
      return "Hi! 👋 Welcome to NovaCart. Ask about your order, then enter a demo Order ID (NC1001, NC1002, or NC1003).";
    }
    if (/thank/.test(q)) return "You're welcome! 💜";
    return "I can help with your order and demo transaction details. Type “order” to begin.";
  }
  function sendMessage(text){
    const clean=text.trim();
    if(!clean)return;
    addMessage(clean,'user');
    input.value='';
    const quick=messages.querySelector('.nova-chat-quick');
    if(quick)quick.remove();
    setTimeout(()=>addMessage(answerFor(clean),'bot'),250);
  }
  form.addEventListener('submit',e=>{e.preventDefault();sendMessage(input.value)});
  messages.addEventListener('click',e=>{
    const button=e.target.closest('[data-chat]');
    if(button)sendMessage(button.dataset.chat);
  });
})();