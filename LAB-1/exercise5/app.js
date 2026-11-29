const meals = [
  { day: "Monday",    dish: "Thieboudienne",        vegetarian: false },
  { day: "Tuesday",   dish: "Ndambé",               vegetarian: true },
  { day: "Wednesday", dish: "Yassa poulet",         vegetarian: false },
  { day: "Thursday",  dish: "Couscous aux légumes", vegetarian: true },
  { day: "Friday",    dish: "Mafé",                 vegetarian: false },
];

const menu  = document.querySelector("#menu");
const count = document.querySelector("#count");

function createMealItem(meal) {
    const li=document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = meal.day;

    li.append(strong);
    li.append(": " + meal.dish);
    
    if(meal.vegetarian)
    {
         li.classList.add("veg")
    }
    return li;
}
    for  (const meal of meals)
    {
        const item=createMealItem(meal);
        menu.append(item);
    }
    count.textContent=meals.length +"meals · " + 
     meals.filter(meal=>meal.vegetarian).length + " vegetarian";
