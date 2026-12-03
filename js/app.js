const products = [
  {id:1,name:"Avocado",category:"Fruits",price:89,old:109,unit:"2 pcs",icon:"🥑",badge:"FRESH"},
  {id:2,name:"Strawberries",category:"Fruits",price:149,old:179,unit:"250 g",icon:"🍓",badge:"20% OFF"},
  {id:3,name:"Farm Carrots",category:"Vegetables",price:49,old:59,unit:"500 g",icon:"🥕",badge:"BESTSELLER"},
  {id:4,name:"Green Broccoli",category:"Vegetables",price:79,old:99,unit:"1 pc",icon:"🥦",badge:"FRESH"},
  {id:5,name:"Whole Milk",category:"Dairy",price:64,old:70,unit:"1 litre",icon:"🥛",badge:"POPULAR"},
  {id:6,name:"Cheddar Cheese",category:"Dairy",price:189,old:220,unit:"200 g",icon:"🧀",badge:"DEAL"},
  {id:7,name:"Crunchy Granola",category:"Snacks",price:229,old:260,unit:"400 g",icon:"🥣",badge:"NEW"},
  {id:8,name:"Dark Chocolate",category:"Snacks",price:129,old:149,unit:"100 g",icon:"🍫",badge:"TOP PICK"},
  {id:9,name:"Fresh Apples",category:"Fruits",price:119,old:139,unit:"1 kg",icon:"🍎",badge:"FRESH"},
  {id:10,name:"Sweet Bananas",category:"Fruits",price:59,old:69,unit:"1 dozen",icon:"🍌",badge:"VALUE"},
  {id:11,name:"Red Tomatoes",category:"Vegetables",price:45,old:55,unit:"500 g",icon:"🍅",badge:"FRESH"},
  {id:12,name:"Greek Yogurt",category:"Dairy",price:99,old:119,unit:"400 g",icon:"🥛",badge:"PROTEIN"}
];

const categories = [
  {name:"Fruits",icon:"🍎",count:"18 items"},
  {name:"Vegetables",icon:"🥬",count:"24 items"},
  {name:"Dairy",icon:"🥛",count:"12 items"},
  {name:"Snacks",icon:"🍪",count:"31 items"},
  {name:"Beverages",icon:"🧃",count:"20 items"},
  {name:"Bakery",icon:"🥐",count:"16 items"}
];

let cart = JSON.parse(localStorage.getItem("freshcart-cart") || "[]");
let activeCategory = "All";
let searchTerm = "";

const productGrid = document.getElementById("productGrid");
const categoryGrid = document.getElementById("categoryGrid");
const emptyState = document.getElementById("emptyState");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function money(value){ return `₹${value.toLocaleString("en-IN")}`; }

function renderCategories(){
  categoryGrid.innerHTML = categories.map(c => `
    <button class="category ${activeCategory === c.name ? "selected" : ""}" data-category="${c.name}">
      <span class="cat-icon">${c.icon}</span>
      <strong>${c.name}</strong>
      <span>${c.count}</span>
    </button>
  `).join("");

  categoryGrid.querySelectorAll(".category").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll(".filter").forEach(f => f.classList.toggle("active", f.dataset.category === activeCategory));
      renderCategories();
      renderProducts();
      document.getElementById("products").scrollIntoView({behavior:"smooth"});
    });
  });
}

function filteredProducts(){
  return products.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const textMatch = !searchTerm || `${p.name} ${p.category}`.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && textMatch;
  });
}

function renderProducts(){
  const list = filteredProducts();
  productGrid.innerHTML = list.map(p => `
    <article class="product">
      <div class="product-visual">
        <span class="badge">${p.badge}</span>
        ${p.icon}
      </div>
      <div class="product-info">
        <span class="category-name">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.unit}</p>
        <div class="price-row">
          <div><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span></div>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name}">+</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.classList.toggle("hidden", list.length !== 0);
  productGrid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)));
  });
}

function saveCart(){
  localStorage.setItem("freshcart-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty += 1;
  else cart.push({id,qty:1});
  saveCart();
  openCart();
}

function changeQty(id, delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
}

function renderCart(){
  const cartItems = document.getElementById("cartItems");
  const empty = document.getElementById("cartEmpty");
  const footer = document.getElementById("cartFooter");
  const count = cart.reduce((sum,x)=>sum+x.qty,0);
  document.getElementById("cartCount").textContent = count;

  if(!cart.length){
    cartItems.innerHTML = "";
    empty.classList.remove("hidden");
    footer.classList.add("hidden");
    return;
  }

  empty.classList.add("hidden");
  footer.classList.remove("hidden");
  cartItems.innerHTML = cart.map(x => {
    const p = products.find(y => y.id === x.id);
    return `
      <div class="cart-item">
        <div class="cart-item-icon">${p.icon}</div>
        <div>
          <h4>${p.name}</h4>
          <p>${money(p.price)} · ${p.unit}</p>
          <div class="qty">
            <button data-dec="${p.id}">−</button>
            <strong>${x.qty}</strong>
            <button data-inc="${p.id}">+</button>
          </div>
          <button class="remove" data-remove="${p.id}">Remove</button>
        </div>
        <strong>${money(p.price*x.qty)}</strong>
      </div>
    `;
  }).join("");

  const subtotal = cart.reduce((sum,x)=>{
    const p = products.find(y=>y.id===x.id);
    return sum + p.price*x.qty;
  },0);
  document.getElementById("subtotal").textContent = money(subtotal);

  cartItems.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.inc),1));
  cartItems.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.dec),-1));
  cartItems.querySelectorAll("[data-remove]").forEach(b=>{
    b.onclick=()=>{
      cart=cart.filter(x=>x.id!==Number(b.dataset.remove));
      saveCart();
    };
  });
}

function openCart(){ cartDrawer.classList.add("open"); overlay.classList.remove("hidden"); }
function closeCart(){ cartDrawer.classList.remove("open"); overlay.classList.add("hidden"); }

document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
overlay.onclick=closeCart;

document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{
    activeCategory=btn.dataset.category;
    document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    renderCategories();
    renderProducts();
  });
});

function runSearch(){
  searchTerm=document.getElementById("searchInput").value.trim();
  activeCategory="All";
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));
  renderCategories();
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}
document.getElementById("searchBtn").onclick=runSearch;
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")runSearch();});

document.getElementById("shopNowBtn").onclick=()=>document.getElementById("products").scrollIntoView({behavior:"smooth"});
document.getElementById("exploreBtn").onclick=()=>document.getElementById("categories").scrollIntoView({behavior:"smooth"});
document.getElementById("promoBtn").onclick=()=>document.getElementById("products").scrollIntoView({behavior:"smooth"});
document.getElementById("viewAllBtn").onclick=()=>{
  activeCategory="All"; searchTerm="";
  document.getElementById("searchInput").value="";
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));
  renderCategories(); renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
};

const accountModal=document.getElementById("accountModal");
document.getElementById("accountBtn").onclick=()=>accountModal.classList.remove("hidden");
document.getElementById("closeAccount").onclick=()=>accountModal.classList.add("hidden");
accountModal.addEventListener("click",e=>{if(e.target===accountModal)accountModal.classList.add("hidden")});

document.getElementById("checkoutBtn").onclick=()=>{
  if(!cart.length) return;
  alert("Demo checkout: connect this button to your backend/payment service.");
};

renderCategories();
renderProducts();
renderCart();
