const groceryList = [];
function renderLists() {
  document.querySelector(".grocery-list").innerHTML = "";
  for (let i = 0; i < groceryList.length; i++) {
    const item = groceryList[i];
    // console.log(item);

    document.querySelector(".grocery-list").innerHTML += `
        <div class="grocery-items mb-2">
          <div><button class="btn btn-outline-primary plus" data-index="${i}">+</button></div>
          <div><span class="text-wrap text-break">${item.name}</span><p class="text-secondary">Qty:${item.qty}</p></div> 
          <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary minus" data-index="${i}">-</button>
          <button onclick="deleteItem(${i})"
          class="btn btn-danger">Delete</button>
          </div>
        </div>
        `;
  }
  document.querySelector(".total-list-items span").innerText =
    groceryList.length;
  totalQuantity();

  document.querySelectorAll(".plus").forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.getAttribute("data-index");
      groceryList[index].qty++;
      renderLists();
    });
  });
  document.querySelectorAll(".minus").forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.getAttribute("data-index");
      if (groceryList[index].qty > 1) {
        groceryList[index].qty--;
      }
      renderLists();
    });
  });
}
function addLists() {
  var listInput = document.querySelector(".form-input");
  const name = listInput.value;

  // console.log(groceryList);

  if (name === "") {
    alert("Please enter an item");
    groceryList.pop();
    return;
  }

  groceryList.push({ name: name, qty: 1 });
  renderLists();
  listInput.value = "";
}
function deleteItem(i) {
  groceryList.splice(i, 1);
  renderLists();
}
function totalQuantity() {
  let totalQty = groceryList.reduce((sum, item) => sum + item.qty, 0);
  document.querySelector(".quantity span").innerText = totalQty;
}
