export const calculateBMR = (weight, height, age, gender) => {
    // Mifflin-St Jeor Equation
    let bmr = (10 * weight) + (6.25 * height) + (5 * age);
    if (gender === 'male') {
        bmr += 5;
    } else {
        bmr -= 161;
    }
    return bmr;
};

export const calculateTDEE = (bmr, activityLevel) => {
    const multipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
    };
    return bmr * (multipliers[activityLevel] || 1.2);
};

export const calculateTargetCalories = (tdee, goalSpeed) => {
    const deficits = {
        slow: 250,      // ~0.25kg/week
        normal: 500,    // ~0.5kg/week
        fast: 750       // ~0.75kg/week
    };
    const deficit = deficits[goalSpeed] || 500;
    return Math.max(1200, Math.round(tdee - deficit)); // Safety floor of 1200 kcal
};

export const calculateWaterIntake = (weight) => {
    // Approx 35ml per kg
    return (weight * 0.035).toFixed(1);
};
