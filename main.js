const cartList = document.getElementById("cartList");
const buttons = document.querySelectorAll(".addBtn");
const shopBtn = document.getElementById("shopBtn");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        const product = this.parentElement.querySelector("h3").textContent;
 <br></br>
        const li = document.createElement("li");
        li.textContent = product + " added to cart";
        cartList.appendChild(li);
    });
});

shopBtn.addEventListener("click", function () {
    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });
});