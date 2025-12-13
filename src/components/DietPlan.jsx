import React, { useState } from 'react';
import GroceryList from './GroceryList';

const DietPlan = ({ planData, onReset }) => {
    const { calories, water, weekSchedule } = planData;
    const [selectedDayIndex, setSelectedDayIndex] = useState(0);

    const currentDay = weekSchedule[selectedDayIndex];

    return (
        <div className="diet-plan fade-in">
            <div className="results-header">
                <h2>Your Weekly Plan</h2>
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-value">{calories}</span>
                        <span className="stat-label">Daily Target</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{water}L</span>
                        <span className="stat-label">Water Intake</span>
                    </div>
                </div>
            </div>

            <div className="day-tabs">
                {weekSchedule.map((day, index) => (
                    <button
                        key={index}
                        className={`day-tab ${index === selectedDayIndex ? 'active' : ''}`}
                        onClick={() => setSelectedDayIndex(index)}
                    >
                        {day.day.substring(0, 3)}
                    </button>
                ))}
            </div>

            <div className="plan-content-grid">
                <div className="meal-plan-section">
                    <div className="meal-plan-container">
                        <h3>{currentDay.day}'s Menu</h3>
                        <p className="subtitle">Kerala Style Fat Loss Meals</p>

                        <div className="meal-card">
                            <div className="meal-header">
                                <h4>Breakfast</h4>
                                <span className="meal-cals">{currentDay.breakfast.calories} kcal</span>
                            </div>
                            <div className="meal-content">
                                <div className="meal-name">{currentDay.breakfast.name}</div>
                                <span className={`tag ${currentDay.breakfast.type}`}>{currentDay.breakfast.quality}</span>
                            </div>
                        </div>

                        <div className="meal-card">
                            <div className="meal-header">
                                <h4>Lunch</h4>
                                <span className="meal-cals">{currentDay.lunch.calories} kcal</span>
                            </div>
                            <div className="meal-content">
                                <div className="meal-name">{currentDay.lunch.name}</div>
                                <span className={`tag ${currentDay.lunch.type}`}>{currentDay.lunch.quality}</span>
                            </div>
                        </div>

                        <div className="meal-card">
                            <div className="meal-header">
                                <h4>Dinner</h4>
                                <span className="meal-cals">{currentDay.dinner.calories} kcal</span>
                            </div>
                            <div className="meal-content">
                                <div className="meal-name">{currentDay.dinner.name}</div>
                                <span className={`tag ${currentDay.dinner.type}`}>{currentDay.dinner.quality}</span>
                            </div>
                        </div>

                        <div className="meal-card">
                            <div className="meal-header">
                                <h4>Snack</h4>
                                <span className="meal-cals">{currentDay.snack.calories} kcal</span>
                            </div>
                            <div className="meal-content">
                                <div className="meal-name">{currentDay.snack.name}</div>
                                <span className={`tag ${currentDay.snack.type}`}>{currentDay.snack.quality}</span>
                            </div>
                        </div>

                        <div className="total-check">
                            Day Total: <strong>{currentDay.totalCalories} kcal</strong> (Target: {calories})
                        </div>
                    </div>
                </div>

                <div className="grocery-section">
                    <GroceryList weekSchedule={weekSchedule} />
                </div>
            </div>

            <button onClick={onReset} className="reset-btn">
                Start Over
            </button>
        </div>
    );
};

export default DietPlan;
