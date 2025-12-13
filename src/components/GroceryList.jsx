import React from 'react';

const GroceryList = ({ weekSchedule }) => {
    // Extract all ingredients from all days
    const allIngredients = weekSchedule.flatMap(day => [
        ...(day.breakfast.ingredients || []),
        ...(day.lunch.ingredients || []),
        ...(day.dinner.ingredients || []),
        ...(day.snack.ingredients || [])
    ]);

    // Unique ingredients
    const uniqueIngredients = [...new Set(allIngredients)].sort();

    return (
        <div className="grocery-list-container">
            <h3>🛒 Weekly Grocery List</h3>
            <p className="subtitle">Combined shopping list for 7 days</p>
            <div className="grocery-grid">
                {uniqueIngredients.map((item, index) => (
                    <div key={index} className="grocery-item">
                        <input type="checkbox" id={`item-${index}`} />
                        <label htmlFor={`item-${index}`}>{item}</label>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GroceryList;
