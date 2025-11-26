// Local Thanksgiving meal data with your images
const meals = [
    {
        name: "Roasted Turkey",
        description: "Classic oven-roasted turkey seasoned with herbs and butter.",
        image: "images/roasted_turkey.jpg"
    },
    {
        name: "Mashed Potatoes",
        description: "Creamy mashed potatoes whipped with butter, cream, and garlic.",
        image: "images/mashed_potatoes.jpg"
    },
    {
        name: "Stuffing",
        description: "Savory bread stuffing with celery, onion, and sage.",
        image: "images/stuffing.jpg"
    },
    {
        name: "Pumpkin Pie",
        description: "Traditional pumpkin pie topped with whipped cream.",
        image: "images/pumpkin_pie.jpg"
    }
];

document.getElementById("loadMeals").addEventListener("click", () => {
    const container = document.getElementById("mealContainer");

    container.innerHTML = ""; // Clear previous content

    meals.forEach(meal => {
        const card = `
            <div class="mealCard">
                <img src="${meal.image}" alt="${meal.name}">
                <h2>${meal.name}</h2>
                <p>${meal.description}</p>
            </div>
        `;

        container.innerHTML += card;
    });
});


