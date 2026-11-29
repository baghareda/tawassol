let nameInput = document.querySelector("#name");
let formationInput = document.querySelector("#formation");
let emailInput = document.querySelector("#email");
let addButton = document.querySelector("#add");
let liste = document.querySelector("#liste");

addButton.addEventListener("click", function() {

    let li = document.createElement("li");

    li.textContent = nameInput.value + " - " +
                     formationInput.value + " - " +
                     emailInput.value;

    liste.appendChild(li);

    nameInput.value = "";
    emailInput.value = "";
});
