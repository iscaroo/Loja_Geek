let cartCount = localStorage.getItem("cartCount")
  ? Number(localStorage.getItem("cartCount"))
  : 0;

let cartTotal = localStorage.getItem("cartTotal")
  ? Number(localStorage.getItem("cartTotal"))
  : 0;

const countElement = document.querySelector("#cart-count");
const totalElement = document.querySelector("#cart-total");

function atualizarCarrinho() {
  countElement.textContent = cartCount;
  totalElement.textContent = cartTotal.toFixed(2);

  document
    .querySelector(".info-carrinho")
    .classList.add("animar");

  setTimeout(() => {
    document
      .querySelector(".info-carrinho")
      .classList.remove("animar");
  }, 400);

  localStorage.setItem("cartCount", cartCount);
  localStorage.setItem("cartTotal", cartTotal);
}

atualizarCarrinho();

const addButtons = document.querySelectorAll(".add-btn");



addButtons.forEach(button => {
  button.addEventListener("click", () => {

    const preco = Number(button.dataset.price);

    cartCount++;
    cartTotal += preco;

    atualizarCarrinho();

    alert("Produto adicionado!");
  });
});

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(button => {
  button.addEventListener("click", () => {

    if (cartCount <= 0) return;

    const preco = Number(button.dataset.price);

    cartCount--;
    cartTotal -= preco;

    if (cartTotal < 0) {
      cartTotal = 0;
    }

    atualizarCarrinho();
  });
});