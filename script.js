
let nameInput = document.querySelector("#name");
let formationInput = document.querySelector("#formation");
let emailInput = document.querySelector("#email");
let addButton = document.querySelector("#add");
let liste = document.querySelector("#liste");

let totalCount = document.querySelector("#total-count");
let selectedCount = document.querySelector("#total-selected");

let deleteButton = document.querySelector(".delete");

let searchInput = document.querySelector(".search-bar input");
let categoryButtons = document.querySelectorAll(".categories button");

addButton.addEventListener("click", function() {

    let nameRegex = /^[A-Za-z ]{3,}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim() === "") {
        alert("Please enter your full name");
    }
    else if (!nameRegex.test(nameInput.value.trim())) {
        alert("Name must contain at least 3 letters");
    }
    else if (formationInput.value === "") {
        alert("Please select a formation");
    }
    else if (emailInput.value.trim() === "") {
        alert("Please enter your email");
    }
    else if (!emailRegex.test(emailInput.value.trim())) {
        alert("Please enter a valid email");
    }
    else {

        let li = document.createElement("li");

        li.textContent = nameInput.value + " - " +
                         formationInput.options[formationInput.selectedIndex].text + " - " +
                         emailInput.value;

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        li.appendChild(checkbox);

        checkbox.addEventListener("change", function() {

            if (checkbox.checked) {
                selectedCount.textContent++;
            }
            else {
                selectedCount.textContent--;
            }

        });

        liste.appendChild(li);
        filterParticipants();

        totalCount.textContent++;

        nameInput.value = "";
        emailInput.value = "";
        formationInput.value = "";
    }
});

deleteButton.addEventListener("click", function() {

    let checkboxes = liste.querySelectorAll("input");

    checkboxes.forEach(function(checkbox) {

        if (checkbox.checked) {

            liste.removeChild(checkbox.parentElement);

            totalCount.textContent--;
            selectedCount.textContent--;

        }

    });

});

let selectedCategory = "All";

function filterParticipants() {

    let participants = liste.querySelectorAll("li");

    participants.forEach(function(participant) {

        let searchValue = searchInput.value.toLowerCase();
        let participantText = participant.textContent.toLowerCase();

        if (participantText.includes(searchValue) &&
            (selectedCategory === "All" ||
             participantText.includes(selectedCategory.toLowerCase()))) {

            participant.style.display = "";

        }
        else {
            participant.style.display = "none";
        }

    });

}

searchInput.addEventListener("input", function() {
    filterParticipants();
});

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.textContent.trim();

        filterParticipants();

    });

});