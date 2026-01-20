/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

//====================================== sidebar mobile =========================================
const mobileMenuBtn = document.getElementById("header-menu-btn")//btn (3 lines)
const sidebar = document.getElementById("sidebar") 
const sidebarOverlay = document.querySelector(".sidebar-overlay");//background

mobileMenuBtn.addEventListener("click",() =>{
   sidebar.classList.add("open");  
   sidebarOverlay.classList.add("active");
})
function closeSidebar(){
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active")
}
//when click on overlay 
sidebarOverlay.addEventListener("click", () => {
  closeSidebar()
});
//=====(x)
const sidebarCloseBtn = document.getElementById("sidebar-close-btn")
sidebarCloseBtn.addEventListener("click",()=>{
  closeSidebar()
})
//==================================================================== 
const gridBtn = document.getElementById("grid-view-btn");
const listBtn = document.getElementById("list-view-btn");
const container = document.getElementById("recipes-container");

gridBtn.addEventListener("click", () => {
 
  gridBtn.classList.add("bg-white", "shadow-sm");
  listBtn.classList.remove("bg-white", "shadow-sm");


  gridBtn.querySelector("i").classList.replace("text-gray-500", "text-gray-700");
  listBtn.querySelector("i").classList.replace("text-gray-700", "text-gray-500");

 
  container.classList.remove("flex", "flex-col");
  container.classList.add("grid", "grid-cols-4", "gap-4");
});

listBtn.addEventListener("click", () => {

  listBtn.classList.add("bg-white", "shadow-sm");
  gridBtn.classList.remove("bg-white", "shadow-sm");

 
  listBtn.querySelector("i").classList.replace("text-gray-500", "text-gray-700");
  gridBtn.querySelector("i").classList.replace("text-gray-700", "text-gray-500");

 
  container.classList.remove("grid", "grid-cols-4", "gap-4");
  container.classList.add("flex", "flex-col", "gap-4");
});

//header section
const headerTitle = document.getElementById("header-title");
const headerDesc = document.getElementById("header-desc");

//group of objects for change header page
const headerContent = {
  meals: {
    title: "Meals & Recipes",
    desc: "Discover delicious and nutritious recipes tailored for you",
  },
  products: {
    title: "Product Scanner",
    desc: "Search packaged foods by name or barcode",
  },
  foodlog: {
    title: "Food Log",
    desc: "Track your daily nutrition and food intake",
  },
  Recipe:{
    title: "Recipe Details",
    desc: "View full recipe information and nutrition facts"
  }
};

//search variable
 const search = document.getElementById("search-filters-section");
 const mealCategories = document.getElementById("meal-categories-section")//meal categories
 
// object sections
const sections = {
  meals: document.getElementById("all-recipes-section"),
  details: document.getElementById("meal-details"),
  products: document.getElementById("products-section"),
  foodlog: document.getElementById("foodlog-section"),
};

//function for show & hidden
function showSection(sectionName) {

  Object.values(sections).forEach(section => {
    section.classList.add("hidden");
  });
   
  sections[sectionName].classList.remove("hidden");

  // control  search
  if (sectionName === "meals") {
    search.classList.remove("hidden");
    mealCategories.classList.remove("hidden");
  } else {
    search.classList.add("hidden");
     mealCategories.classList.add("hidden");
  }

  headerTitle.textContent = headerContent[sectionName].title;
  headerDesc.textContent = headerContent[sectionName].desc;
}
//=========================================================
//switch between sections
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const text = link.innerText.toLowerCase();

    if (text.includes("meals")) {
      showSection("meals");
    }
    else if (text.includes("product")) {
      showSection("products");
    }
    else if (text.includes("food")) {
      showSection("foodlog");
    }
  });
});
//========================== search meals ===========================
const filtersSection = document.querySelector("#search-filters-section .flex.items-center"); 

const cuisines = [
  { name: "All Cuisines", area: "" },
  { name: "Algerian", area: "Algerian" },
  { name: "American", area: "American" },
  { name: "Argentinian", area: "Argentinian" },
  { name: "Australian", area: "Australian" },
  { name: "British", area: "British" },
  { name: "Canadian", area: "Canadian" },
  { name: "Chinese", area: "Chinese" },
  { name: "Croatian", area: "Croatian" },
  { name: "Dutch", area: "Dutch" },
  { name: "Egyptian", area: "Egyptian" }
];
cuisines.forEach(cuisine => {
  const btn = document.createElement("button");
  btn.className = "area-filter-btn px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 hover:text-white transition-all bg-gray-100 text-gray-700";
  btn.dataset.area = cuisine.area;
  btn.textContent = cuisine.name;

 
  btn.addEventListener("click", () => {
    fetchMealsByArea(cuisine.area); 
  });

  filtersSection.appendChild(btn);
});
async function fetchMealsByArea(area) {
  recipesGrid.innerHTML = `<p>Loading...</p>`; 

  try {
    const url = area 
      ? `https://nutriplan-api.vercel.app/api/meals/filter?area=${encodeURIComponent(area)}&page=1&limit=25`
      : `https://nutriplan-api.vercel.app/api/meals/filter?page=1&limit=25`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Network response not ok");

    const data = await res.json();
    getData = data.results;
    showData();
  } catch(err) {
    console.error(err);
    recipesGrid.innerHTML = `<p class="text-red-500 text-center">Failed to load meals</p>`;
  }
}
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {
  const query = this.value.trim();

  if (query.length === 0) {
    // لو مسحت الكلام يرجع كل الوجبات
    fetchAllMeals();
    return;
  }

  searchMeals(query);
});
//=================================================
async function searchMeals(query) {
  try {
    recipesGrid.innerHTML = `<p class="text-center">Searching...</p>`;

    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${encodeURIComponent(query)}&page=1&limit=25`
    );

    if (!res.ok) throw new Error("Search failed");

    const data = await res.json();
    getData = data.results;
    showData();
  } catch (err) {
    console.error(err);
    recipesGrid.innerHTML = `
      <p class="text-red-500 text-center">
        No meals found for "${query}"
      </p>`;
  }
}
//=======================================================
async function fetchAllMeals() {
  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?page=1&limit=25`
    );
    const data = await res.json();
    getData = data.results;
    showData();
  } catch (err) {
    console.error(err);
  }
}
//=================================== categories-grid =========================================================
const categoriesGrid = document.getElementById("categories-grid");
const recipesGrid = document.getElementById("recipes-grid");
//array of objects
const categories = [
  { category: "Chicken", icon: "fa-drumstick-bite", coloricon: "amber-50", colorTo: "orange-50", iconFrom: "amber-400", iconTo: "orange-500", borderColor: "amber-200" },
  { category: "Dessert", icon: "fa-cake-candles", coloricon: "pink-50", colorTo: "rose-50", iconFrom: "pink-400", iconTo: "rose-500", borderColor: "pink-200" },
  { category: "Lamb", icon: "fa-drumstick-bite", coloricon: "orange-50", colorTo: "amber-50", iconFrom: "orange-400", iconTo: "amber-500", borderColor: "orange-200" },
  { category: "Miscellaneous", icon: "fa-bowl-rice", coloricon: "slate-50", colorTo: "gray-50", iconFrom: "slate-400", iconTo: "gray-500", borderColor: "slate-200" },
  { category: "Pasta", icon: "fa-bowl-food", coloricon: "yellow-50", colorTo: "amber-50", iconFrom: "yellow-400", iconTo: "amber-500", borderColor: "yellow-200" },
  { category: "Pork", icon: "fa-bacon", coloricon: "rose-50", colorTo: "red-50", iconFrom: "rose-400", iconTo: "red-500", borderColor: "rose-200" },
  { category: "Seafood", icon: "fa-fish", coloricon: "cyan-50", colorTo: "blue-50", iconFrom: "cyan-400", iconTo: "blue-500", borderColor: "cyan-200" },
  { category: "Side", icon: "fa-plate-wheat", coloricon: "green-50", colorTo: "emerald-50", iconFrom: "green-400", iconTo: "emerald-500", borderColor: "green-200" },
  { category: "Starter", icon: "fa-utensils", coloricon: "teal-50", colorTo: "cyan-50", iconFrom: "teal-400", iconTo: "cyan-500", borderColor: "teal-200" },
  { category: "Vegan", icon: "fa-leaf", coloricon: "emerald-50", colorTo: "green-50", iconFrom: "emerald-400", iconTo: "green-500", borderColor: "emerald-200" },
  { category: "Vegetarian", icon: "fa-seedling", coloricon: "lime-50", colorTo: "green-50", iconFrom: "lime-400", iconTo: "green-500", borderColor: "lime-200" },
];

categories.forEach(cat => {
  categoriesGrid.innerHTML += `
    <div class="category-card bg-gradient-to-br from-${cat.coloricon} to-${cat.colorTo} rounded-xl p-3 border border-${cat.borderColor} hover:border-${cat.iconTo} hover:shadow-md cursor-pointer transition-all group" data-category="${cat.category}">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 bg-gradient-to-br from-${cat.iconFrom} to-${cat.iconTo} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
          <i class="text-sm text-white fa-solid ${cat.icon}"></i>
        </div>
        <div>
          <h3 class="text-sm font-bold text-gray-900">${cat.category}</h3>
        </div>
      </div>
    </div>
  `;
});

//=============================================================

let getData = [];

function addCategoryListeners() {
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.dataset.category.toLowerCase();
      getMealsByCategory(category);
    });
  });
}

async function getMealsByCategory(category) {
  recipesGrid.innerHTML = `<div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>`;

  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${category}&page=1&limit=25`);
    if (!response.ok) throw new Error("Network response not ok");

    const data = await response.json();
    getData = data.results;

    showData();


  } catch (err) {
    console.error(err);
    recipesGrid.innerHTML = `<p class="text-center text-red-500">Failed to load meals</p>`;
  }
}

function showData() {
  recipesGrid.innerHTML = " ";
  getData.forEach(meal => {
     recipesGrid.innerHTML +=`
      <div
        class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
        data-meal-id="${meal.id}"
      >
        <div class="relative h-48 overflow-hidden">
          <img
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src="${meal.thumbnail}"
            alt="${meal.area}"
            loading="lazy"
          />
          <div class="absolute bottom-3 left-3 flex gap-2">
            <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
              ${meal.category}
            </span>
            <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
              ${meal.area}
            </span>
          </div>
        </div>
        <div class="p-4">
          <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
            ${meal.name}
          </h3>
          <p class="text-xs text-gray-600 mb-3 line-clamp-2">
            Delicious recipe to try!
          </p>
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-gray-900">
              <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
              ${meal.category}
            </span>
            <span class="font-semibold text-gray-500">
              <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
              ${meal.area}
            </span>
          </div>
        </div>
      </div>`
    ;
  });
  
}

addCategoryListeners();

async function getMealDetails(id) {
  try {
    const res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
    const data = await res.json();
    const meal = data.result; 
    // console.log(meal)
    showMealDetails(meal);
    analyzeNutrition(meal) // إرسال المكونات للـ Nutrition API
  } catch (error) {
    console.log(error);
  }
}


recipesGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".recipe-card");
  if (!card) return;

  const mealId = card.dataset.mealId;
  getMealDetails(mealId);


  const meals = document.getElementById("all-recipes-section");
  const mealDetail = document.getElementById("meal-details");
  const searchFiltersS = document.getElementById("search-filters-section");
  const mealCategoriesS = document.getElementById("meal-categories-section");

  if (meals) meals.classList.add("hidden");
  if (mealDetail) mealDetail.classList.remove("hidden");
  if (searchFiltersS) searchFiltersS.classList.add("hidden");
  if (mealCategoriesS) mealCategoriesS.classList.add("hidden");
});

let btnlog;

function showMealDetails(meal) {
  const mealDetail = document.getElementById("meal-details");
  const allMeals = document.getElementById("all-recipes-section");
  const searchFiltersS = document.getElementById("search-filters-section");
  const mealCategoriesS = document.getElementById("meal-categories-section");

  allMeals.classList.add("hidden");
  mealDetail.classList.remove("hidden");
  searchFiltersS.classList.add("hidden");
  mealCategoriesS.classList.add("hidden");
 
  mealDetail.innerHTML = `
       
        <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-arrow-left" data-prefix="fas" data-icon="arrow-left" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"></path></svg></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img src="${meal.thumbnail}" alt="${meal.name}" class="w-full h-full object-cover">
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category}</span>
                  <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${meal.area}</span>
                  <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">Casserole</span>
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" data-prefix="fas" data-icon="clock" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512 256 256 0 1 1 0-512zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-utensils" data-prefix="fas" data-icon="utensils" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"></path></svg></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-fire" data-prefix="fas" data-icon="fire" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M160.5-26.4c9.3-7.8 23-7.5 31.9 .9 12.3 11.6 23.3 24.4 33.9 37.4 13.5 16.5 29.7 38.3 45.3 64.2 5.2-6.8 10-12.8 14.2-17.9 1.1-1.3 2.2-2.7 3.3-4.1 7.9-9.8 17.7-22.1 30.8-22.1 13.4 0 22.8 11.9 30.8 22.1 1.3 1.7 2.6 3.3 3.9 4.8 10.3 12.4 24 30.3 37.7 52.4 27.2 43.9 55.6 106.4 55.6 176.6 0 123.7-100.3 224-224 224S0 411.7 0 288c0-91.1 41.1-170 80.5-225 19.9-27.7 39.7-49.9 54.6-65.1 8.2-8.4 16.5-16.7 25.5-24.2zM225.7 416c25.3 0 47.7-7 68.8-21 42.1-29.4 53.4-88.2 28.1-134.4-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5-17.3-22.1-49.1-62.4-65.3-83-5.4-6.9-15.2-8-21.5-1.9-18.3 17.8-51.5 56.8-51.5 104.3 0 68.6 50.6 109.2 113.7 109.2z"></path></svg></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button id="log-meal-btn" class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all" data-meal-id="${meal.id}">
              <i data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-list-check" data-prefix="fas" data-icon="list-check" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M133.8 36.3c10.9 7.6 13.5 22.6 5.9 33.4l-56 80c-4.1 5.8-10.5 9.5-17.6 10.1S52 158 47 153L7 113C-2.3 103.6-2.3 88.4 7 79S31.6 69.7 41 79l19.8 19.8 39.6-56.6c7.6-10.9 22.6-13.5 33.4-5.9zm0 160c10.9 7.6 13.5 22.6 5.9 33.4l-56 80c-4.1 5.8-10.5 9.5-17.6 10.1S52 318 47 313L7 273c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l19.8 19.8 39.6-56.6c7.6-10.9 22.6-13.5 33.4-5.9zM224 96c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zm0 160c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zM160 416c0-17.7 14.3-32 32-32l288 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0c-17.7 0-32-14.3-32-32zM64 376a40 40 0 1 1 0 80 40 40 0 1 1 0-80z"></path></svg></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto">9 items</span>
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">3/4 cup</span> soy
                      sauce
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">1/2 cup</span>
                      water
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">1/4 cup</span>
                      brown sugar
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">1/2 teaspoon</span>
                      ground ginger
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">1/2 teaspoon</span>
                      minced garlic
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">4 Tablespoons</span>
                      cornstarch
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">2</span> chicken
                      breasts
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">1 bag</span>
                      stir-fry vegetables
                    </span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">3 cups</span>
                      brown rice
                    </span>
                  </div>
                </div>
              </div>

              <!-- Instructions -->
              
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <div class="space-y-4">
                 ${instructions(meal)}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="text-red-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-video" data-prefix="fas" data-icon="video" role="img" viewBox="0 0 576 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z"></path></svg></i>
                  Video Tutorial
                </h2>
                <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                  <iframe src="${meal.youtube}" class="absolute inset-0 w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen="">
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-chart-pie" data-prefix="fas" data-icon="chart-pie" role="img" viewBox="0 0 576 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"></path></svg></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">485</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins &amp; Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

// back button
  document.getElementById("back-to-meals-btn").addEventListener("click", () => {
    mealDetail.classList.add("hidden");
    allMeals.classList.remove("hidden");
    searchFiltersS.classList.remove("hidden");
    mealCategoriesS.classList.remove("hidden");
  });

   btnlog = document.getElementById("log-meal-btn") ;
   let modal = document.getElementById("log-meal-modal");

     btnlog.addEventListener("click", () => {
     modal.classList.remove("hidden");
  
      modal.innerHTML = `
            <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                <div class="flex items-center gap-4 mb-6">
                    <img src="${meal.thumbnail}" alt="${meal.name}" class="w-16 h-16 rounded-xl object-cover">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                        <p class="text-gray-500 text-sm">${meal.name}</p>
                    </div>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                    <div class="flex items-center gap-3">
                        <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"></path></svg></i>
                        </button>
                        <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                        <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                        </button>
                    </div>
                </div>
                
                
                <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                    <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                    <div class="grid grid-cols-4 gap-2 text-center">
                        <div>
                            <p class="text-lg font-bold text-emerald-600" id="modal-calories">${finalresponse.perServing.calories}</p>
                            <p class="text-xs text-gray-500">Calories</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-blue-600" id="modal-protein">${finalresponse.perServing.protein}g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${finalresponse.perServing.carbs}g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-purple-600" id="modal-fat">${finalresponse.perServing.fat}g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                    </div>
                </div>
                
                
                <div class="flex gap-3">
                    <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                        Cancel
                    </button>
                    <button id="confirm-log-meal" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                        <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                        Log Meal
                    </button>
                </div>
            </div>
        
      `;
      

const cancelBtn = document.getElementById("cancel-log-meal");
cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

const confirmBtn = document.getElementById("confirm-log-meal");
confirmBtn.addEventListener("click", () => {
   
    let meals = {
       img:meal.thumbnail,
        name:finalresponse.recipeName,
        serving: finalresponse.servings,
        calories: finalresponse.perServing.calories,
        protein: finalresponse.perServing.protein,
        carbs: finalresponse.perServing.carbs,
        fat: finalresponse.perServing.fat,
        time: new Date().toLocaleTimeString()
    };

   
    let foodLog = JSON.parse(localStorage.getItem("foodlog-section")) || [];
    foodLog.push(meals);
    localStorage.setItem("foodLog", JSON.stringify(foodLog));
    renderFoodLog();
    modal.style.display = "none";
});

    });
  };


function renderFoodLog() {
    const foodLogContainer = document.getElementById("foodlog-section"); 

    const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
    
// إنشاء كائن التاريخ الحالي
const today = new Date();

// مصفوفات لأسماء الأيام والشهور
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];


const dayName = days[today.getDay()]; 
const monthName = months[today.getMonth()]; 
const dateNumber = today.getDate(); 

const formattedDate = `${dayName}, ${monthName} ${dateNumber}`;

function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();   
    let minutes = now.getMinutes(); 
    let seconds = now.getSeconds(); 

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    return `${hours}:${minutes}`;
}

// تجربة الطباعة في الكونسول
console.log(getCurrentTime());

    foodLogContainer.innerHTML = ""; 

    foodLog.forEach((meal, index) => {
        foodLogContainer.innerHTML += `
         
            <div class="max-w-7xl mx-auto">
                <!-- Page Header -->
                <div class="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold mb-2">
                                <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                                Daily Food Log
                            </h2>
                            <p class="opacity-90">Track and monitor your daily nutrition intake</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm opacity-80">Today</p>
                            <p class="text-xl font-bold">${formattedDate}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Today's Summary with Progress -->
                <div id="foodlog-today-section" class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
                    <h3 class="text-lg font-bold text-gray-900 mb-4">
                        <i class="mr-2 text-orange-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-fire" data-prefix="fas" data-icon="fire" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M160.5-26.4c9.3-7.8 23-7.5 31.9 .9 12.3 11.6 23.3 24.4 33.9 37.4 13.5 16.5 29.7 38.3 45.3 64.2 5.2-6.8 10-12.8 14.2-17.9 1.1-1.3 2.2-2.7 3.3-4.1 7.9-9.8 17.7-22.1 30.8-22.1 13.4 0 22.8 11.9 30.8 22.1 1.3 1.7 2.6 3.3 3.9 4.8 10.3 12.4 24 30.3 37.7 52.4 27.2 43.9 55.6 106.4 55.6 176.6 0 123.7-100.3 224-224 224S0 411.7 0 288c0-91.1 41.1-170 80.5-225 19.9-27.7 39.7-49.9 54.6-65.1 8.2-8.4 16.5-16.7 25.5-24.2zM225.7 416c25.3 0 47.7-7 68.8-21 42.1-29.4 53.4-88.2 28.1-134.4-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5-17.3-22.1-49.1-62.4-65.3-83-5.4-6.9-15.2-8-21.5-1.9-18.3 17.8-51.5 56.8-51.5 104.3 0 68.6 50.6 109.2 113.7 109.2z"></path></svg></i>
                        Today's Nutrition
                    </h3>
                    
                    <!-- Progress Bars -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        
            <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">Calories</span>
                    <span class="text-xs text-emerald-600">64%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="h-2.5 rounded-full bg-emerald-500" style="width: 64%"></div>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-emerald-600">${finalresponse.perServing.calories} kcal</span>
                    <span class="text-gray-400">/ 2000 kcal</span>
                </div>
            </div>
        
                        
            <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">Protein</span>
                    <span class="text-xs text-blue-600">64%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="h-2.5 rounded-full bg-blue-500" style="width: 64%"></div>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-blue-600">${finalresponse.perServing.protein} g</span>
                    <span class="text-gray-400">/ 50 g</span>
                </div>
            </div>
        
                        
            <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">Carbs</span>
                    <span class="text-xs text-amber-600">96%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="h-2.5 rounded-full bg-amber-500" style="width: 96%"></div>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-amber-600">${finalresponse.perServing.carbs} g</span>
                    <span class="text-gray-400">/ 250 g</span>
                </div>
            </div>
        
                        
            <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">Fat</span>
                    <span class="text-xs text-purple-600">69%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="h-2.5 rounded-full bg-purple-500" style="width: 69%"></div>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-purple-600">${finalresponse.perServing.fat} g</span>
                    <span class="text-gray-400">/ 65 g</span>
                </div>
            </div>
        
                    </div>
                    
                    <!-- Logged Items -->
                    <div class="border-t border-gray-200 pt-4">
                        <div class="flex items-center justify-between mb-3">
                            <h4 class="text-sm font-semibold text-gray-700">Logged Items (1)</h4>
                            
                                <button id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium">
                                    <i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" data-prefix="fas" data-icon="trash" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"></path></svg></i>Clear All
                                </button>
                            
                        </div>
                        
                        
            <div class="space-y-3 max-h-96 overflow-y-auto">
                
                    <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                        <div id="foodimg" class="flex items-center gap-4">
                            <img src="" alt="${finalresponse.recipeName}" class="w-14 h-14 rounded-xl object-cover">
                            <div>
                                <p class="font-semibold text-gray-900">${finalresponse.recipeName}</p>
                                <p class="text-sm text-gray-500">
                                    ${finalresponse.servings} servings
                                    <span class="mx-1">•</span>
                                    <span class="text-emerald-600">Recipe</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">${getCurrentTime()} AM</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${finalresponse.perServing.calories}</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${finalresponse.perServing.protein}g P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${finalresponse.perServing.carbs}g C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${finalresponse.perServing.fat}g F</span>
                            </div>
                            <button class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="0">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                            </button>
                        </div>
                    </div>
                
            </div>
        
                    </div>
                </div>
                
                <!-- Weekly Overview -->
                <div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
                    <h3 class="text-lg font-bold text-gray-900 mb-4">
                        <i class="mr-2 text-indigo-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar-week" data-prefix="fas" data-icon="calendar-week" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 32 0c35.3 0 64 28.7 64 64l0 288c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 128C0 92.7 28.7 64 64 64l32 0 0-32c0-17.7 14.3-32 32-32zm0 256c-17.7 0-32 14.3-32 32l0 64c0 17.7 14.3 32 32 32l192 0c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l-192 0z"></path></svg></i>
                        Weekly Overview
                    </h3>
                    
                    <div class="grid grid-cols-7 gap-2">
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Wed</p>
                                <p class="text-sm font-medium text-gray-900">14</p>
                                <div class="mt-2 text-gray-300">
                                    <p class="text-lg font-bold">${finalresponse.perServing.fat}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                
                            </div>
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Thu</p>
                                <p class="text-sm font-medium text-gray-900">15</p>
                                <div class="mt-2 text-gray-300">
                                    <p class="text-lg font-bold">${finalresponse.perServing.calories}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                
                            </div>
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Fri</p>
                                <p class="text-sm font-medium text-gray-900">16</p>
                                <div class="mt-2 text-gray-300">
                                    <p class="text-lg font-bold">${finalresponse.perServing.calories}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                
                            </div>
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Sat</p>
                                <p class="text-sm font-medium text-gray-900">17</p>
                                <div class="mt-2 text-emerald-600">
                                    <p class="text-lg font-bold">${finalresponse.perServing.calories}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                <p class="text-xs text-gray-400 mt-1">1 items</p>
                            </div>
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Sun</p>
                                <p class="text-sm font-medium text-gray-900">18</p>
                                <div class="mt-2 text-gray-300">
                                    <p class="text-lg font-bold">0</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                
                            </div>
                        
                            <div class="text-center ">
                                <p class="text-xs text-gray-500 mb-1">Mon</p>
                                <p class="text-sm font-medium text-gray-900">19</p>
                                <div class="mt-2 text-gray-300">
                                    <p class="text-lg font-bold">0</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                
                            </div>
                        
                            <div class="text-center bg-indigo-100 rounded-xl">
                                <p class="text-xs text-gray-500 mb-1">Tue</p>
                                <p class="text-sm font-medium text-gray-900">20</p>
                                <div class="mt-2 text-emerald-600">
                                    <p class="text-lg font-bold">${finalresponse.totals.calories}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                <p class="text-xs text-gray-400 mt-1">1 items</p>
                            </div>
                        
                    </div>
                </div>
                
                <!-- Quick Stats -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                <i class="text-emerald-600 text-xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-chart-line" data-prefix="fas" data-icon="chart-line" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M64 64c0-17.7-14.3-32-32-32S0 46.3 0 64L0 400c0 44.2 35.8 80 80 80l400 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 416c-8.8 0-16-7.2-16-16L64 64zm406.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L320 210.7 262.6 153.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l73.4-73.4 57.4 57.4c12.5 12.5 32.8 12.5 45.3 0l128-128z"></path></svg></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Weekly Average</p>
                                <p class="text-xl font-bold text-gray-900">${finalresponse.totalWeight} kcal</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                <i class="text-blue-600 text-xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-utensils" data-prefix="fas" data-icon="utensils" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"></path></svg></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Total Items This Week</p>
                                <p class="text-xl font-bold text-gray-900">2 items</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                <i class="text-purple-600 text-xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-bullseye" data-prefix="fas" data-icon="bullseye" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M448 256a192 192 0 1 0 -384 0 192 192 0 1 0 384 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256 80a80 80 0 1 0 0-160 80 80 0 1 0 0 160zm0-224a144 144 0 1 1 0 288 144 144 0 1 1 0-288zM224 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"></path></svg></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Days On Goal</p>
                                <p class="text-xl font-bold text-gray-900">${finalresponse.servings}/ 7</p>

                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    })

    
    };
 
//=========================
function instructions(meal) {
  if (!meal || !meal.instructions || !meal.instructions.length) {
    return `<div class="p-4 text-gray-500">No instructions available.</div>`;
  }

  let instructionsHTML = "";

  meal.instructions.forEach((step, index) => {
    instructionsHTML += `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
          ${index + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">
          ${step}
        </p>
      </div>
    `;
  });

  return `
    <div class="bg-white rounded-2xl shadow-lg p-6">
      <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <i class="text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-shoe-prints" data-prefix="fas" data-icon="shoe-prints" role="img" viewBox="0 0 576 512" aria-hidden="true"><path fill="currentColor" d="..."></path></svg></i>
        Instructions
      </h2>
      <div class="space-y-4">
        ${instructionsHTML}
      </div>
    </div>
  `;
}

//==================================================================================
const placeholder = document.getElementById("logged-placeholder");


const loggedActionsDiv = document.createElement("div");
loggedActionsDiv.className = "flex justify-center gap-3"; 


loggedActionsDiv.innerHTML = `
    <a href="#meals" class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
        Browse Recipes
    </a>
    <a href="#products" class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-barcode" data-prefix="fas" data-icon="barcode" role="img" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32s32-14.3 32-32L64 64c0-17.7-14.3-32-32-32zm88 0c-13.3 0-24 10.7-24 24l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24zm72 32l0 384c0 17.7 14.3 32 32 32s32-14.3 32-32l0-384c0-17.7-14.3-32-32-32s-32 14.3-32 32zm208-8l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24zm-96 0l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
        Scan Product
    </a>
`;

// clear placeholder
placeholder.insertAdjacentElement("afterend", loggedActionsDiv);
//=============================================================

let finalresponse;
async function analyzeNutrition(meal) {

  
  const originalHTML = btnlog.innerHTML;
 
   //btn loading change
    btnlog.disabled = true;
    btnlog.style.backgroundColor = "#e5e7eb";
    btnlog.style.color = "#4b5563"; 
    btnlog.innerHTML = `
     <span class="w-4 h-4 border-2 border-dotted border-gray-700 border-t-transparent rounded-full animate-spin inline-block mr-2"></span>
Calculating....
    `;
  if (!meal.ingredients || meal.ingredients.length === 0) {
    console.log("No valid ingredients to send to Nutrition API");
    return;
  }

  
  const ingredientsStr = meal.ingredients.map(ing => `${ing.measure} ${ing.ingredient}`);
  try {
    const res = await fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "8d6PPwtd0ccpsFuEjpuapVHHKsTpCZKUWZ4fa3ai"
      },
      body: JSON.stringify({
        recipeName: meal.name,
        ingredients: ingredientsStr
      })
    });

    const data = await res.json();
     finalresponse = data.data;
    console.log("Nutrition API Response:",  finalresponse);
    showNutirationFacts()
    return data;
  } catch (err) {
    console.error( err);
  }finally {
     btnlog.disabled = false;
    btnlog.style.backgroundColor = "#2756e5"; 
    btnlog.style.color = "#ffffff"; 
    btnlog.innerHTML =  originalHTML;
  }
}

function showNutirationFacts(){
  
  const nutritionFacts = document.getElementById("nutrition-facts-container")
  nutritionFacts.innerHTML=`
  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${finalresponse.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${finalresponse.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${finalresponse.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${finalresponse.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${finalresponse.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${finalresponse.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${finalresponse.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div>
                    </div>
                  </div>
                    </div>
                  </div>
  `
document.getElementById("hero-calories").textContent = `${finalresponse.perServing.calories} cal/serving`
}

//====================================== product section ================================
const productCategories = [
   { name: "Breakfast Cereals", colorFrom: "amber-500", colorTo: "orange-500" },
   { name: "Beverages", colorFrom: "blue-500", colorTo: "cyan-500" },
   { name: "Snacks", colorFrom: "purple-500", colorTo: "pink-500" },
   { name: "Dairy Products", colorFrom: "sky-400", colorTo: "blue-500" },
   { name: "Fruits", colorFrom: "red-500", colorTo: "rose-500" },
   { name: "Vegetables", colorFrom: "green-500", colorTo: "emerald-500" },
   { name: "Breads", colorFrom: "amber-600", colorTo: "yellow-500" },
   { name: "Meats", colorFrom: "red-600", colorTo: "rose-600" },
   { name: "Frozen Foods", colorFrom: "cyan-500", colorTo: "blue-600" },
   { name: "Sauces & Condiments", colorFrom: "orange-500", colorTo: "red-500" }
];

const productCategoriesContainer = document.getElementById("product-categories");
const productsGrid = document.getElementById("products-grid");

productCategoriesContainer.innerHTML = "";

//create btns
productCategories.forEach(cat => {
     
    productCategoriesContainer.innerHTML += `
        <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r from-${cat.colorFrom} to-${cat.colorTo} text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="${cat.name}">
            ${cat.name}
        </button>
    `;
});

// add event for each btn
document.querySelectorAll(".product-category-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category.toLowerCase().replace(/\s+/g, "_");
        getProCategory(category);
    });
});


let getpro = [];
let filteredPro = [];
//search by name
const searchpro = document.getElementById("product-search-input");
const searchBtn = document.getElementById("search-product-btn");
searchBtn.addEventListener("click", async () => {
  const query =searchpro.value.trim();
  if (!query) return;

  productsGrid.innerHTML = `
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
  `;

  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${query}&page=1&limit=24`
    );
    const data = await response.json();

    getpro = data.results || [];
    filteredPro = getpro;

    if (getpro.length === 0) {
      productsGrid.innerHTML = `<p class="text-center text-gray-500">No products found</p>`;
      return;
    }

    showProducts();
  } catch (error) {
    console.error(error);
    productsGrid.innerHTML = `<p class="text-center text-red-500">Search failed</p>`;
  }
});
//search by barcode
const barcodeInput = document.getElementById("barcode-input");
const barcodeBtn = document.getElementById("lookup-barcode-btn");

barcodeBtn.addEventListener("click", async () => {
  const barcode = barcodeInput.value.trim();
  if (!barcode) return;

  productsGrid.innerHTML = `
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
    </div>
  `;

  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );
    const data = await response.json();

    if (!data.result) {
      productsGrid.innerHTML = `<p class="text-center text-gray-500">Product not found</p>`;
      return;
    }

    getpro = [data.result];
    filteredPro = getpro;
    showProducts();

  } catch (err) {
    console.error(err);
    productsGrid.innerHTML = `<p class="text-center text-red-500">Invalid barcode</p>`;
  }
});

// Enter btn
barcodeInput.addEventListener("keypress", e => {
  if (e.key === "Enter") barcodeBtn.click();
});

async function getProCategory(procategory) {
    productsGrid.innerHTML = `
        <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
    `;

    try {
        const response = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${procategory}`);
        if (!response.ok) throw new Error("Network response not ok");

        const data = await response.json();
        getpro = data.results || [];
        
        showProducts();

    } catch (err) {
        console.error(err);
        productsGrid.innerHTML = `<p class="text-center text-red-500">Failed to load products</p>`;
    }
}


function showProducts() {
    productsGrid.innerHTML = ""; 

    getpro.forEach(meal => {
        const nutritionGrade = meal.nutritionGrade || "unknown";
        const novaGroup = meal.novaGroup || "?";

        productsGrid.innerHTML += `
            <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="6111021090049">
            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                
                    <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${meal.image}" alt="${meal.name}" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML='&lt;div class=\'w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center\'&gt;&lt;i class=\'fa-solid fa-box text-gray-400 text-2xl\'&gt;&lt;/i&gt;&lt;/div&gt;'">
                
                
                <!-- Nutri-Score Badge -->
                
                    <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                        ${nutritionGrade}
                    </div>
                
                
                <!-- NOVA Badge -->
                
                    <div class="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA 3">
                        ${novaGroup}
                    </div>
                
            </div>
            
            <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${meal.brand}</p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${meal.name}
                </h3>
                
                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-weight-scale" data-prefix="fas" data-icon="weight-scale" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M116.6 192c-3-10.1-4.6-20.9-4.6-32 0-61.9 50.1-112 112-112S336 98.1 336 160c0 11.1-1.6 21.9-4.6 32l-71 0 24.6-44.3c6.4-11.6 2.3-26.2-9.3-32.6s-26.2-2.3-32.6 9.3l-37.6 67.7-88.8 0zM128 32L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64l-64 0C293.3 11.9 260 0 224 0s-69.3 11.9-96 32z"></path></svg></i>${meal.nutrients.calories} g</span>
                    <span><i class="mr-1" data-fa-i2svg=""><svg class="svg-inline--fa fa-fire" data-prefix="fas" data-icon="fire" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M160.5-26.4c9.3-7.8 23-7.5 31.9 .9 12.3 11.6 23.3 24.4 33.9 37.4 13.5 16.5 29.7 38.3 45.3 64.2 5.2-6.8 10-12.8 14.2-17.9 1.1-1.3 2.2-2.7 3.3-4.1 7.9-9.8 17.7-22.1 30.8-22.1 13.4 0 22.8 11.9 30.8 22.1 1.3 1.7 2.6 3.3 3.9 4.8 10.3 12.4 24 30.3 37.7 52.4 27.2 43.9 55.6 106.4 55.6 176.6 0 123.7-100.3 224-224 224S0 411.7 0 288c0-91.1 41.1-170 80.5-225 19.9-27.7 39.7-49.9 54.6-65.1 8.2-8.4 16.5-16.7 25.5-24.2zM225.7 416c25.3 0 47.7-7 68.8-21 42.1-29.4 53.4-88.2 28.1-134.4-4.5-9-16-9.6-22.5-2l-25.2 29.3c-6.6 7.6-18.5 7.4-24.7-.5-17.3-22.1-49.1-62.4-65.3-83-5.4-6.9-15.2-8-21.5-1.9-18.3 17.8-51.5 56.8-51.5 104.3 0 68.6 50.6 109.2 113.7 109.2z"></path></svg></i>${meal.nutrients.fat} kcal/100g</span>
                </div>
                
                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">${meal.nutrients.protein}g</p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">${meal.nutrients.carbs}g</p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">${meal.nutrients.fat}g</p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">${meal.nutrients.sugar}g</p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                </div>
            </div>
        </div>`
            });
          }

   