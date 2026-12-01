import { allRecipes } from "../data/recipes.mjs";

const showRecipes = document.querySelector("#showRecipes");
const popupBox =document.querySelector("#popupBox");
const popupInfo = document.querySelector("#popupInfo");
const closeButton =document.querySelector("#closeButton");



 // Creates a card for each recipe
allRecipes.forEach(recipe => {

    const recipeCard = document.createElement("section");

    if (recipe.title === "Honey Salmon") {
            
        recipeCard.innerHTML = `
            <h3>"AAA" + ${recipe.title}</h3>
            <a href="#" class="recipeLink">View ${recipe.title}</a>
        `;

        recipeCard.querySelector(".recipeLink").addEventListener("click", (event) => {
            event.preventDefault();
            showStuff(recipe);
        });

        showRecipes.appendChild(recipeCard);
    }
});


//shows info for each card/dialog once more info is clicked and has a close button
function showStuff(r){
    console.log(r);
    popupInfo.innerHTML = `
    <h2>${r.title}</h2>
    <img src="${r.images}" alt="${r.title}">
    <ul><span> Ingredients: </span>
    <ul>${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
    <p><span>Directions:</span></p>
    <ul>${r.directions.map(d => `<li>${d}</li>`).join("")}</ul>`

    popupBox.showModal();
}

closeButton.addEventListener(('click'), () => {
    popupBox.close()});

