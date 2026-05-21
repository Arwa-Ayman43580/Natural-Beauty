var count = 0;

function addToCart() {
    count = count + 1;
    document.getElementById('cart-num').innerHTML = count;
    alert("Item added to cart!");
}