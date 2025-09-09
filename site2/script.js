const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-phone-menu")
});
menuCloseButton.addEventListener("click", () => {
  document.body.classList.toggle("show-phone-menu")
})

// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  //Responsive breakpoints
  breakpoints:{
    0:{
      slidesPerView: 1
    },
    768:{
      slidesPerView: 2
    },
    1024:{
      slidesPerView: 3
    },
  }
});

function onclioklog(){
 window.location.href="/"
}



const orderBtn = document.getElementById("orderBtn");
const popup = document.getElementById("popup");
const saveBtn = document.getElementById("saveBtn");
const cartBtn = document.getElementById("cartBtn");
const purchases = document.getElementById("purchases");
const purchasesList = document.getElementById("purchasesList");
const closePurchases = document.getElementById("closePurchases");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

function renderOrders() {
  purchasesList.innerHTML = "";
  orders.forEach((order, index) => {
    const div = document.createElement("div");
    div.className = "purchase-item";
    div.innerHTML = `
      <p><strong>المنتج:</strong> ${order.name}</p>
      <p><strong>السعر:</strong> ${order.price} $</p>
      <p><strong>الكمية:</strong> ${order.quantity}</p>
      <p><strong>الإجمالي:</strong> ${order.total} $</p>
      <button onclick="deleteOrder(${index})" class="btn btn-danger">🗑 حذف</button>
    `;
    purchasesList.appendChild(div);
  });
}

function deleteOrder(index) {
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  renderOrders();
}

orderBtn.addEventListener("click", () => popup.style.display = "flex");
cartBtn.addEventListener("click", () => purchases.classList.add("active"));
closePurchases.addEventListener("click", () => purchases.classList.remove("active"));

saveBtn.addEventListener("click", () => {
  const name = document.getElementById("productName").value.trim();
  const price = parseFloat(document.getElementById("productPrice").value) || 0;
  const quantity = parseInt(document.getElementById("productQuantity").value) || 0;
  if(!name || price <= 0 || quantity <= 0) return alert("من فضلك أدخل بيانات صحيحة");

  const total = price * quantity;
  orders.push({ name, price, quantity, total });
  localStorage.setItem("orders", JSON.stringify(orders));

  renderOrders();
  popup.style.display = "none";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productQuantity").value = "";
});

window.onclick = (e) => { if(e.target === popup) popup.style.display = "none"; }

renderOrders();
window.deleteOrder = deleteOrder;
