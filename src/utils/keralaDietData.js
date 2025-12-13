export const keralaDietData = {
    breakfast: [
        { name: "Puttu & Kadala Curry", calories: 350, type: "veg", quality: "Balanced", ingredients: ["Rice Flour", "Coconut", "Black Chickpeas", "Onion", "Spices"] },
        { name: "Appam & Vegetable Stew", calories: 300, type: "veg", quality: "Light", ingredients: ["Rice Flour", "Coconut Milk", "Carrot", "Potato", "Beans"] },
        { name: "Idli & Sambar", calories: 250, type: "veg", quality: "Low Calorie", ingredients: ["Rice", "Urad Dal", "Toor Dal", "Drumstick", "Vegetables"] },
        { name: "Dosa & Coconut Chutney", calories: 350, type: "veg", quality: "Tasty", ingredients: ["Rice", "Urad Dal", "Coconut", "Green Chilli"] },
        { name: "Oats Upma with Veggies", calories: 300, type: "veg", quality: "High Fiber", ingredients: ["Oats", "Carrot", "Beans", "Onion"] },
        { name: "Appam & Egg Roast", calories: 400, type: "non-veg", quality: "High Protein", ingredients: ["Rice Flour", "Coconut Milk", "Eggs", "Onion", "Tomato"] },
        { name: "Bread Omelette (Kerala Style)", calories: 350, type: "non-veg", quality: "Quick", ingredients: ["Bread", "Eggs", "Onion", "Green Chilli"] }
    ],
    lunch: [
        { name: "Kerala Red Rice, Thoran & Sambar", calories: 450, type: "veg", quality: "Balanced", ingredients: ["Kerala Matta Rice", "Cabbage/Beans", "Coconut", "Toor Dal", "Vegetables"] },
        { name: "Rice, Avial & Pulissery", calories: 500, type: "veg", quality: "Traditional", ingredients: ["Rice", "Mixed Vegetables", "Coconut", "Curd", "Cucumber"] },
        { name: "Rice, Moru Curry & Mezhukkupuratti", calories: 450, type: "veg", quality: "Simple", ingredients: ["Rice", "Curd", "Banana/Beans", "Spices"] },
        { name: "Rice, Fish Curry (Meen Curry) & Cucumber Kichadi", calories: 500, type: "non-veg", quality: "High Protein", ingredients: ["Rice", "Fish (Sardine/Mackerel)", "Kudampuli", "Coconut", "Cucumber"] },
        { name: "Rice, Chicken Roast (Dry) & Salad", calories: 550, type: "non-veg", quality: "High Protein", ingredients: ["Rice", "Chicken", "Onion", "Spices", "Cucumber", "Tomato"] }
    ],
    dinner: [
        { name: "Wheat Chapathi & Mixed Veg Curry", calories: 350, type: "veg", quality: "Light", ingredients: ["Wheat Flour", "Carrot", "Potato", "Green Peas", "Coconut Milk"] },
        { name: "Ragi Dosa & Chutney", calories: 300, type: "veg", quality: "High Fiber", ingredients: ["Ragi Flour", "Rice Flour", "Coconut", "Red Chilli"] },
        { name: "Kanji (Rice Porridge) & Payar", calories: 300, type: "veg", quality: "Easy Digest", ingredients: ["Rice", "Green Gram", "Coconut"] },
        { name: "Wheat Chapathi & Grilled Chicken", calories: 400, type: "non-veg", quality: "High Protein", ingredients: ["Wheat Flour", "Chicken", "Pepper", "Lemon"] },
        { name: "Salad with Boiled Eggs", calories: 300, type: "non-veg", quality: "Low Carb", ingredients: ["Lettuce/Spinach", "Cucumber", "Tomato", "Eggs", "Olive Oil"] }
    ],
    snacks: [
        { name: "Black Coffee/Tea (No Sugar)", calories: 5, type: "all", quality: "Zero Cal", ingredients: ["Coffee/Tea Powder", "Water"] },
        { name: "Nuts (Almonds/Walnuts)", calories: 150, type: "all", quality: "Healthy Fats", ingredients: ["Almonds", "Walnuts"] },
        { name: "Buttermilk (Sambharam)", calories: 50, type: "all", quality: "Probiotic", ingredients: ["Curd", "Ginger", "Green Chilli", "Curry Leaves"] },
        { name: "Fruit Salad", calories: 100, type: "all", quality: "Vitamins", ingredients: ["Banana", "Papaya", "Apple"] }
    ]
};

export const generateWeeklyPlan = (targetCalories, foodPreference) => {
    const filterItems = (items) => {
        if (foodPreference === 'non-veg') return items;
        return items.filter(item => item.type === 'veg' || item.type === 'all');
    };

    const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const bfItems = filterItems(keralaDietData.breakfast);
    const lunchItems = filterItems(keralaDietData.lunch);
    const dinnerItems = filterItems(keralaDietData.dinner);
    const snackItems = filterItems(keralaDietData.snacks);

    const weekPlan = [];
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    for (let i = 0; i < 7; i++) {
        const breakfast = getRandom(bfItems);
        const lunch = getRandom(lunchItems);
        const dinner = getRandom(dinnerItems);
        const snack = getRandom(snackItems);
        const total = breakfast.calories + lunch.calories + dinner.calories + snack.calories;

        weekPlan.push({
            day: days[i],
            breakfast,
            lunch,
            dinner,
            snack,
            totalCalories: total
        });
    }

    return weekPlan;
};
