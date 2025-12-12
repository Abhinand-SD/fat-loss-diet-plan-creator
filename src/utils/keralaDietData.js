export const keralaDietData = {
    breakfast: [
        { name: "Puttu & Kadala Curry", calories: 350, type: "veg", quality: "Balanced" },
        { name: "Appam & Vegetable Stew", calories: 300, type: "veg", quality: "Light" },
        { name: "Idli & Sambar", calories: 250, type: "veg", quality: "Low Calorie" },
        { name: "Dosa & Coconut Chutney", calories: 350, type: "veg", quality: "Tasty" },
        { name: "Oats Upma with Veggies", calories: 300, type: "veg", quality: "High Fiber" },
        { name: "Appam & Egg Roast", calories: 400, type: "non-veg", quality: "High Protein" },
        { name: "Bread Omelette (Kerala Style)", calories: 350, type: "non-veg", quality: "Quick" }
    ],
    lunch: [
        { name: "Kerala Red Rice, Thoran & Sambar", calories: 450, type: "veg", quality: "Balanced" },
        { name: "Rice, Avial & Pulissery", calories: 500, type: "veg", quality: "Traditional" },
        { name: "Rice, Moru Curry & Mezhukkupuratti", calories: 450, type: "veg", quality: "Simple" },
        { name: "Rice, Fish Curry (Meen Curry) & Cucumber Kichadi", calories: 500, type: "non-veg", quality: "High Protein" },
        { name: "Rice, Chicken Roast (Dry) & Salad", calories: 550, type: "non-veg", quality: "High Protein" }
    ],
    dinner: [
        { name: "Wheat Chapathi & Mixed Veg Curry", calories: 350, type: "veg", quality: "Light" },
        { name: "Ragi Dosa & Chutney", calories: 300, type: "veg", quality: "High Fiber" },
        { name: "Kanji (Rice Porridge) & Payar", calories: 300, type: "veg", quality: "Easy Digest" },
        { name: "Wheat Chapathi & Grilled Chicken", calories: 400, type: "non-veg", quality: "High Protein" },
        { name: "Salad with Boiled Eggs", calories: 300, type: "non-veg", quality: "Low Carb" }
    ],
    snacks: [
        { name: "Black Coffee/Tea (No Sugar)", calories: 5, type: "all", quality: "Zero Cal" },
        { name: "Nuts (Almonds/Walnuts)", calories: 150, type: "all", quality: "Healthy Fats" },
        { name: "Buttermilk (Sambharam)", calories: 50, type: "all", quality: "Probiotic" },
        { name: "Fruit Salad", calories: 100, type: "all", quality: "Vitamins" }
    ]
};

export const generateDailyPlan = (targetCalories, foodPreference) => {
    // Simple logic to distribute calories roughly:
    // Breakfast: 25%, Lunch: 35%, Dinner: 25%, Snacks: 15%

    const filterItems = (items) => {
        if (foodPreference === 'non-veg') return items;
        return items.filter(item => item.type === 'veg' || item.type === 'all');
    };

    const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const bfItems = filterItems(keralaDietData.breakfast);
    const lunchItems = filterItems(keralaDietData.lunch);
    const dinnerItems = filterItems(keralaDietData.dinner);
    const snackItems = filterItems(keralaDietData.snacks);

    const breakfast = getRandom(bfItems);
    const lunch = getRandom(lunchItems);
    const dinner = getRandom(dinnerItems);
    const snack = getRandom(snackItems);

    const total = breakfast.calories + lunch.calories + dinner.calories + snack.calories;

    // This is a simplified generator. 
    // For a real app, we'd try to match the target sum more closely.
    // Here we just pick a menu and let the user see the approx total.
    // We can scale portions if needed, but for simplicity, we just list the items
    // and show the total of the selected menu vs target.

    return {
        breakfast,
        lunch,
        dinner,
        snack,
        totalCalories: total
    };
};
