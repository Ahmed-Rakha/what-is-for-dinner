import recipes from "../Data/recipe.data.js";
import RecipeSummary from "../src/Components/RecipeSummary.js";
import Rating from "../src/Components/Rating.js";
import RecipeMeta from "../src/Components/RecipeMeta.js";
import Ingredients from "../src/Components/Ingredients.js";
import Instructions from "../src/Components/Instructions.js";
import Nutrition from "../src/Components/Nutrition.js";
import Tips from "../src/Components/Tips.js";
var currentRecipe = null;
var getRandomRecipe = () => {
  return recipes[Math.floor(Math.random() * recipes.length)];
};

// Declare all recipe components variables
currentRecipe = getRandomRecipe();
var recipeImageData = {
  imgCover: currentRecipe.imgCover,
  name: currentRecipe.name,
};
var recipeRatingData = {
  ratingsAverage: currentRecipe.ratingsAverage,
  ratingsQuantity: currentRecipe.ratingsQuantity,
};
var recipeSummaryData = {
  name: currentRecipe.name,
  description: currentRecipe.description,
  difficulty: currentRecipe.difficulty,
  category: currentRecipe.category,
  totalTime: currentRecipe.totalTime,
};

var recipeMetaData = {
  prepTime: currentRecipe.prepTime,
  cookTime: currentRecipe.cookTime,
  servings: currentRecipe.servings,
};

//   Handle recipe image
renderElement(recipeImageData, "recipe-image");
//   Handle recipe rating start
renderElement(recipeRatingData, "rating-container");
//   Handle recipe meta
renderElement(recipeMetaData, "recipe-meta");
//   Handle recipe summary start
renderElement(recipeSummaryData, "recipe-summary");

// handle Tabs

var tabs = document.querySelectorAll(".main-content-tabs-container > p");
var selectedTab = document.getElementById("selected-tab-main-content");
function handleActiveTab(currentRecipe) {
  console.log("currentRecipe", currentRecipe);
  console.log("tabs", tabs);
  for (let i = 0; i < tabs.length; i++) {
    if (tabs[i].classList.contains("active")) {
      if (tabs[i].dataset.target.toLowerCase() === "ingredients") {
        selectedTab.innerHTML = Ingredients(currentRecipe.ingredients);
      } else if (tabs[i].dataset.target.toLowerCase() === "instructions") {
        selectedTab.innerHTML = Instructions(currentRecipe.instructions);
      } else if (tabs[i].dataset.target.toLowerCase() === "nutrition") {
        selectedTab.innerHTML = Nutrition(currentRecipe.nutrition);
      } else if (tabs[i].dataset.target.toLowerCase() === "tips") {
        selectedTab.innerHTML = Tips(currentRecipe.tips);
      }
    }
  }
}

handleActiveTab(currentRecipe);

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", () => {
    for (let j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove("active");
    }
    tabs[i].classList.add("active");
    var selectedTab = document.getElementById("selected-tab-main-content");

    switch (tabs[i].dataset.target.toLowerCase()) {
      case "ingredients":
        selectedTab.innerHTML = Ingredients(currentRecipe.ingredients);
        break;
      case "instructions":
        selectedTab.innerHTML = Instructions(currentRecipe.instructions);
        break;
      case "nutrition":
        selectedTab.innerHTML = Nutrition(currentRecipe.nutrition);
        break;
      case "tips":
        selectedTab.innerHTML = Tips(currentRecipe.tips);
        break;
    }
  });
}

function renderElement(elementData, elementId) {
  var element = document.getElementById(elementId);
  switch (elementId) {
    case "recipe-image":
      element.src = elementData.imgCover;
      element.alt = elementData.name;
      break;
    case "rating-container":
      element.innerHTML = Rating(elementData);
      break;
    case "recipe-meta":
      element.innerHTML = RecipeMeta(elementData);
      break;
    case "recipe-summary":
      element.innerHTML = RecipeSummary(elementData);
      break;
  }
}
var handleNextRecipe = () => {
  currentRecipe = getRandomRecipe();
  recipeImageData = {
    imgCover: currentRecipe.imgCover,
    name: currentRecipe.name,
  };
  recipeRatingData = {
    ratingsAverage: currentRecipe.ratingsAverage,
    ratingsQuantity: currentRecipe.ratingsQuantity,
  };
  recipeSummaryData = {
    name: currentRecipe.name,
    description: currentRecipe.description,
    difficulty: currentRecipe.difficulty,
    category: currentRecipe.category,
    totalTime: currentRecipe.totalTime,
  };
  recipeMetaData = {
    prepTime: currentRecipe.prepTime,
    cookTime: currentRecipe.cookTime,
    servings: currentRecipe.servings,
  };
  renderElement(recipeImageData, "recipe-image");
  renderElement(recipeRatingData, "rating-container");
  renderElement(recipeSummaryData, "recipe-summary");
  renderElement(recipeMetaData, "recipe-meta");
  handleActiveTab(currentRecipe);
};

window.handleNextRecipe = handleNextRecipe;
