const form = document.querySelector(".form");
const card1 = document.querySelector(".card1");
const card2 = document.querySelector(".card2");
const selectedRating = document.querySelector(".selected-rating");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // const data = new FormData(form);
    // const ratingValue = data.get("rating");
    const checkedInput = form.querySelector(`input[name="rating"]:checked`);

    if (!checkedInput) return;

    card1.classList.add("hidden");
    card2.classList.remove("hidden");
    selectedRating.textContent = checkedInput.value;
});
