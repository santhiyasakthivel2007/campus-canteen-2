let cart = [];
let total = 0;

function addItem(name, price) {
    cart.push({name, price});
    total += price;
    displayCart();
}

function displayCart() {
    let output = "";

    cart.forEach(item => {
        output += item.name + " - ₹" +
                  item.price + "<br>";
    });

    document.getElementById("cart").innerHTML = output;
    document.getElementById("total").innerText = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add items to cart");
        return;
    }

    alert("Order placed successfully!");
    cart = [];
    total = 0;
    displayCart();
}
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js");
}