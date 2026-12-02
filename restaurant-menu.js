let API_URL = "https://6b087eb358419b87a439a397.mockapi.io/meals";
const restaurant = new URLSearchParams(window.location.search).get("name");
document.getElementById("restaurant-name").textContent = restaurant;
async function getMeals() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const mealsContainer = document.getElementById("meals-container");
        mealsContainer.innerHTML = "";
        const restaurantMeals = data.filter(function(meal) {
            return meal.restaurant === restaurant;
        });
        if (restaurantMeals.length === 0) {
            mealsContainer.innerHTML = "<p>No Meals Found For This Restaurant.</p>";
            return;
        }
        restaurantMeals.forEach(function(meal) {
            mealsContainer.innerHTML += `
                <div class="restaurant-card">
                    <div class="restaurant-info">
                        <h3>${meal.name}</h3>
                        <p>Price: ${meal.price}</p>
                        <p>Category: ${meal.category}</p>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Something Went Wrong :", error);
    }
}
getMeals();
