const products = [

  {
    name:"Ayam Geprek",
    price:20000,
    rating:"⭐ 4.9"
  },

  {
    name:"Es Kopi Susu",
    price:18000,
    rating:"⭐ 4.8"
  },

  {
    name:"Burger Jumbo",
    price:35000,
    rating:"⭐ 4.7"
  },

  {
    name:"Mie Pedas",
    price:25000,
    rating:"⭐ 4.9"
  },

  {
    name:"Pizza Mini",
    price:40000,
    rating:"⭐ 4.9"
  },

  {
    name:"Donat Coklat",
    price:15000,
    rating:"⭐ 4.8"
  }

];

let cart =
JSON.parse(localStorage.getItem('jastipCart')) || [];

const productList =
document.getElementById('product-list');

const cartItems =
document.getElementById('cart-items');

const totalPrice =
document.getElementById('total-price');

const cartCount =
document.getElementById('cart-count');

/* RENDER PRODUK */

function renderProducts(items){

  productList.innerHTML = "";

  items.forEach((product,index)=>{

    productList.innerHTML += `

      <div class="card">

        <div class="menu-top">

          <div class="menu-name">
            ${product.name}
          </div>

          <div class="rating">
            ${product.rating}
          </div>

        </div>

        <div class="price">
          Rp ${product.price.toLocaleString('id-ID')}
        </div>

        <button
          class="btn"
          onclick="addToCart(${index})"
        >
          Tambah
        </button>

      </div>

    `;

  });

}

/* TAMBAH CART */

function addToCart(index){

  cart.push(products[index]);

  saveCart();

  renderCart();

}

/* HAPUS */

function removeFromCart(index){

  cart.splice(index,1);

  saveCart();

  renderCart();

}

/* CART */

function renderCart(){

  cartItems.innerHTML = "";

  let total = 0;

  if(cart.length === 0){

    cartItems.innerHTML =
    '<div class="empty">Keranjang kosong</div>';

  }

  cart.forEach((item,index)=>{

    total += item.price;

    cartItems.innerHTML += `

      <div class="cart-item">

        <div>

          <strong>${item.name}</strong><br>

          Rp ${item.price.toLocaleString('id-ID')}

        </div>

        <button onclick="removeFromCart(${index})">
          X
        </button>

      </div>

    `;

  });

  totalPrice.innerText =
  total.toLocaleString('id-ID');

  cartCount.innerText =
  cart.length;

}

/* TOGGLE */

function toggleCart(){

  const cartBox =
  document.getElementById('cart');

  cartBox.style.display =
  cartBox.style.display === 'block'
  ? 'none'
  : 'block';

}

/* STORAGE */

function saveCart(){

  localStorage.setItem(
    'jastipCart',
    JSON.stringify(cart)
  );

}

/* SEARCH */

function searchItems(){

  const keyword =
  document.getElementById('search')
  .value
  .toLowerCase();

  const filtered =
  products.filter(product=>

    product.name
    .toLowerCase()
    .includes(keyword)

  );

  renderProducts(filtered);

}

/* CHECKOUT */

function checkout(){

  if(cart.length === 0){

    alert('Keranjang kosong!');
    return;

  }

  const nama =
  document.getElementById('customer-name').value;

  const alamat =
  document.getElementById('customer-address').value;

  if(nama === '' || alamat === ''){

    alert('Nama dan alamat wajib diisi!');
    return;

  }

  let total = 0;

  let message =
`🧾 *JASTIPKU - STRUK PEMESANAN* 🧾%0A
━━━━━━━━━━━━━━━%0A
👤 Nama : ${nama}%0A
📍 Alamat : ${alamat}%0A
━━━━━━━━━━━━━━━%0A
🍔 *Pesanan*%0A%0A`;

  cart.forEach((item,index)=>{

    total += item.price;

    message +=
`${index+1}. ${item.name}%0A` +
`💰 Rp ${item.price.toLocaleString('id-ID')}%0A%0A`;

  });

  message +=
`━━━━━━━━━━━━━━━%0A
💵 TOTAL : Rp ${total.toLocaleString('id-ID')}%0A
━━━━━━━━━━━━━━━%0A
🙏 Terima kasih sudah order di JastipKu`;

  const nomorWA = '6282172364569';

  window.open(
    `https://wa.me/${nomorWA}?text=${message}`,
    '_blank'
  );

}

renderProducts(products);

renderCart();