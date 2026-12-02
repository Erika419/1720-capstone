const showRecipes = document.querySelector("#showRecipes");
const recipeCategories = document.querySelector("#recipeCategories");
const popupBox =document.querySelector("#popupBox");
const popupInfo = document.querySelector("#popupInfo");
const closeButton =document.querySelector("#closeButton");

let allRecipes = [];

function createCategoryButton(category) {
    const listItem = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.addEventListener("click", () => {
        filterRecipes(category);
    });
    listItem.appendChild(button);
    recipeCategories.appendChild(listItem);
}

function displayRecipes(category) {
    // Clear everything in the showRecipes section
    showRecipes.replaceChildren();

    allRecipes.forEach(recipe => {
        if (category === "All recipes" || recipe.category === category) {
            const recipeCard = document.createElement("section");
            recipeCard.classList.add("recipe-card");
            recipeCard.innerHTML = `
                <h3>${recipe.title}</h3>
                <a href="#" class="recipeLink">View ${recipe.title}</a>
            `;

            recipeCard.querySelector(".recipeLink").addEventListener("click", event => {
                event.preventDefault();
                showRecipeDetail(recipe);
            });

            showRecipes.appendChild(recipeCard);
        }
    });
}

function filterRecipes(category) {
    recipeCategories.querySelectorAll("button").forEach(button => {
        // highlight the selected category button by setting the aria-pressed attribute to true, and set it to false for all other buttons
        if (button.textContent === category)
            button.setAttribute("aria-pressed", true);
        else
            // set all buttons to aria-pressed false by default
            button.setAttribute("aria-pressed", false);
    });

    displayRecipes(category);
}

fetch("data/recipes.json")
    // Read the json file and convert it to a JavaScript object
    .then(response => {
        return response.json();
    })

    // Read the recipes from the JavaScript object and display the list of categories
    .then(recipes => {
        allRecipes = recipes;
        createCategoryButton("All recipes");
        const categories = [];
        recipes.forEach(recipe => {
            // make sure there are not 2 buttons for the same category
            // Verify that the category has not been added already into the array of categories. If it has not been added, then add it to the array and create a button for it.
            if (!categories.includes(recipe.category)) {
                categories.push(recipe.category);
                createCategoryButton(recipe.category);
            }
        });
        filterRecipes("All recipes");
    })

//shows info for each card/dialog once more info is clicked and has a close button
function showRecipeDetail(r){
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

