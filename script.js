const mealsDiv = document.getElementById("meals");
const randomMealsDiv = document.getElementById("randomMeals");
const popup = document.getElementById("mealPopup");
const mealDetails = document.getElementById("mealDetails");

const API_SEARCH = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const API_RANDOM = "https://www.themealdb.com/api/json/v1/1/random.php";

let favourites = JSON.parse(localStorage.getItem("favs")) || [];

document.getElementById("searchBtn").onclick = () => {
  searchMeals(document.getElementById("searchInput").value);
};

document.getElementById("favBtn").onclick = showFavourites;
document.getElementById("closePopup").onclick = () => popup.classList.add("hidden");


// 🔍 SEARCH MEALS
async function searchMeals(query) {
  if(query.trim() === ""){
    alert("Please enter a meal name");
    return;
  }

  const res = await fetch(API_SEARCH + query);
  const data = await res.json();

  if(!data.meals){
    mealsDiv.innerHTML = "<h2>No meals found 😢</h2>";
    return;
  }

  displayMeals(data.meals);
  document.getElementById("meals").scrollIntoView({ behavior: "smooth" });
}


// 🍽️ DISPLAY SEARCH RESULTS
function displayMeals(meals) {
  mealsDiv.innerHTML = "";

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.className = "meal-card";

    card.innerHTML = `
      <img src="${meal.strMealThumb}">
      <div class="meal-info">
        <h3>${meal.strMeal}</h3>
        <p>🌍 ${meal.strArea}</p>
        <button class="fav-btn">❤️</button>
      </div>
    `;

    card.onclick = () => showMealDetails(meal);

    card.querySelector(".fav-btn").addEventListener("click",(e)=>{
      e.stopPropagation();
      addFav(meal.idMeal);
    });

    mealsDiv.appendChild(card);
  });
}


// 🎲 LOAD RANDOM MEALS ON HOME
async function loadRandomMeals(){
  let meals = [];
  for(let i=0;i<8;i++){
    const res = await fetch(API_RANDOM);
    const data = await res.json();
    meals.push(data.meals[0]);
  }
  displayRandomMeals(meals);
}

function displayRandomMeals(meals){
  randomMealsDiv.innerHTML="";

  meals.forEach(meal=>{
    const card=document.createElement("div");
    card.className="meal-card";

    card.innerHTML=`
      <img src="${meal.strMealThumb}">
      <div class="meal-info">
        <h3>${meal.strMeal}</h3>
        <p>🌍 ${meal.strArea}</p>
      </div>
    `;

    card.onclick=()=>showMealDetails(meal);
    randomMealsDiv.appendChild(card);
  });
}


// 📖 MEAL DETAILS POPUP
function showMealDetails(meal) {
  popup.classList.remove("hidden");

  let ingredients="";
  for(let i=1;i<=20;i++){
    if(meal["strIngredient"+i])
      ingredients+=`<li>${meal["strIngredient"+i]}</li>`;
  }

  mealDetails.innerHTML=`
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" width="300">
    <h3>Ingredients</h3>
    <ul>${ingredients}</ul>
    <p>${meal.strInstructions}</p>
    <a href="${meal.strYoutube}" target="_blank">▶ Watch Video</a>
  `;
}


// ❤️ FAVOURITES
function addFav(id) {
  if (favourites.includes(id)) {
    alert("Already in favourites ❤️");
    return;
  }
  favourites.push(id);
  localStorage.setItem("favs", JSON.stringify(favourites));
  alert("Added to favourites ❤️");
}

async function showFavourites() {
  mealsDiv.innerHTML = "";
  let favMeals = [];

  for (let id of favourites) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    favMeals.push(data.meals[0]);
  }

  displayMeals(favMeals);
}


// 🚀 PAGE LOAD
loadRandomMeals();