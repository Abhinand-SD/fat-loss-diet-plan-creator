import React from 'react';

const DietPlan = ({ planData, onReset }) => {
    const { calories, water, schedule, totalDaily } = planData;

    return (
        <div className="diet-plan fade-in">
            <div className="results-header">
                <h2>Your Weekly Plan</h2>
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-value">{calories}</span>
                        <span className="stat-label">Daily Calories</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{water}L</span>
                        <span className="stat-label">Water Intake</span>
                    </div>
                </div>
            </div>

            <div className="meal-plan-container">
                <h3>Today's Kerala Menu</h3>
                <p className="subtitle">Repeat or rotate similar calorie items for the week</p>

                <div className="meal-card">
                    <div className="meal-header">
                        <h4>Breakfast</h4>
                        <span className="meal-cals">{schedule.breakfast.calories} kcal</span>
                    </div>
                    <div className="meal-content">
                        <div className="meal-name">{schedule.breakfast.name}</div>
                        <span className={`tag ${schedule.breakfast.type}`}>{schedule.breakfast.quality}</span>
                    </div>
                </div>

                <div className="meal-card">
                    <div className="meal-header">
                        <h4>Lunch</h4>
                        <span className="meal-cals">{schedule.lunch.calories} kcal</span>
                    </div>
                    <div className="meal-content">
                        <div className="meal-name">{schedule.lunch.name}</div>
                        <span className={`tag ${schedule.lunch.type}`}>{schedule.lunch.quality}</span>
                    </div>
                </div>

                <div className="meal-card">
                    <div className="meal-header">
                        <h4>Dinner</h4>
                        <span className="meal-cals">{schedule.dinner.calories} kcal</span>
                    </div>
                    <div className="meal-content">
                        <div className="meal-name">{schedule.dinner.name}</div>
                        <span className={`tag ${schedule.dinner.type}`}>{schedule.dinner.quality}</span>
                    </div>
                </div>

                <div className="meal-card">
                    <div className="meal-header">
                        <h4>Snack</h4>
                        <span className="meal-cals">{schedule.snack.calories} kcal</span>
                    </div>
                    <div className="meal-content">
                        <div className="meal-name">{schedule.snack.name}</div>
                        <span className={`tag ${schedule.snack.type}`}>{schedule.snack.quality}</span>
                    </div>
                </div>

                <div className="total-check">
                    Menu Total: <strong>{totalDaily} kcal</strong> (Target: {calories})
                </div>
            </div>

            <button onClick={onReset} className="reset-btn">
                Start Over
            </button>
        </div>
    );
};

export default DietPlan;
