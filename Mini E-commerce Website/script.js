let products = [
{
name: "Lotion",
price: 25,
img:"images/photo.jpg"
},
{
name: "Ordinary Serum",
price: 40,
img: "images/photo1.jpg"
},
{
name: "Pink Cream",
price: 30,
img: "images/photo2.jpg"
},
{
name: "Plumping Serum",
price: 20,
img: "images/photo3.jpg"
},
{
name: "Ordinary Serum",
price: 18,
img: "images/photo4.jpg"
},
{
name: "Natural Mask",
price: 35,
img: "images/photo5.jpg"
}
];


// CART


let cart = JSON.parse(localStorage.getItem("cart")) || [];



let selectedIndex = null;


// RENDER PRODUCTS


function renderProducts() {

let box = document.getElementById("products");
if (!box) return;

let search = document.getElementById("search");
let keyword = search ? search.value.toLowerCase() : "";

box.innerHTML = "";

products
.filter(p => p.name.toLowerCase().includes(keyword))
.forEach((product, index) => {

box.innerHTML += `

<div class="col-12 col-sm-6 col-lg-4 col-xl-3">

<div class="card h-100 position-relative">

<span class="badge-custom">NEW</span>

<img src="${
product.img 
? product.img 
: 'https://via.placeholder.com/300x200?text=No+Image'
}" alt="${product.name}">


<div class="card-body text-center">

<h5>${product.name}</h5>

<p class="price">$${product.price}</p>

<button class="btn btn-outline-primary w-100 mb-2"
onclick="chooseImage(${index})">
Upload Image
</button>

<button class="btn btn-dark w-100 rounded-pill py-2"
onclick="addToCart(${index})">
Add To Cart
</button>

</div>

</div>

</div>

;`

});

}

// IMAGE UPLOAD


function chooseImage(index) {
selectedIndex = index;
document.getElementById("imageInput").click();
}


// input file listener
document.addEventListener("DOMContentLoaded", () => {

let input = document.getElementById("imageInput");

if (!input) return;

input.addEventListener("change", function () {

let file = this.files[0];
if (!file) return;

let reader = new FileReader();

reader.onload = function (e) {
products[selectedIndex].img = e.target.result;
renderProducts();
};

reader.readAsDataURL(file);

});

});


// ADD TO CART


function addToCart(index) {

let item = cart.find(x => x.name === products[index].name);

if (item) {
item.qty++;
} else {
cart.push({
...products[index],
qty: 1
});
}

saveCart();
showToast();

}


// SAVE CART


function saveCart() {

localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();

}

// CART COUNT


function updateCartCount() {

let count = cart.reduce((sum, item) => sum + item.qty, 0);

let el = document.getElementById("count");

if (el) {
el.innerText = count;
}

}



// TOAST


function showToast() {

let toast = document.getElementById("toast");
if (!toast) return;

toast.classList.add("show");

setTimeout(() => {
toast.classList.remove("show");
}, 1500);

}

// THEME


function toggleTheme() {

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
);

}

// LOAD PAGE

window.onload = () => {

if (localStorage.getItem("theme") === "true") {
document.body.classList.add("dark");
}

renderProducts();
updateCartCount();

};