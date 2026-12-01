import { allRecipes } from "../data/recipes.mjs";

const showRecipes = document.querySelector("#showRecipes");
const popupBox =document.querySelector("#popupBox");
const popupInfo = document.querySelector("#popupInfo");
const closeButton =document.querySelector("#closeButton");


//Creates a card for each recipe  
allRecipes.forEach(recipe => {
    //console.log(recipe);
    const recipeCard = document.createElement("section");
    recipeCard.innerHTML =`
        <h3>${recipe.title}</h3>
        <p><span> Recipe ID: </span> ${recipe.id}</p>
        <button> Link</button>
    `;
    recipeCard.querySelector("button").addEventListener("click", () => showStuff(recipe))
    showRecipes.appendChild(recipeCard);
});

//shows info for each card/dialog once more info is clicked and has a close button
function showStuff(r){
    console.log(r);
    popupInfo.innerHTML = `
    <h2>${r.title}</h2>
    <img src="${r.images}" alt="${r.title}">
    <p><span> Ingredients: </span> ${r.ingredients.join(", ")}</p>
    <p><span> Directions: </span> ${r.directions.join(", ")}</p>`

    popupBox.showModal();
}

closeButton.addEventListener(('click'), () => {
    popupBox.close()});

