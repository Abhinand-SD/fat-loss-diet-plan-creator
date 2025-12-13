import React, { useState } from 'react';

const Form = ({ onGenerate }) => {
    const [formData, setFormData] = useState({
        age: '',
        weight: '', // kg
        height: '', // cm
        gender: 'male',
        activity: 'sedentary',
        goalSpeed: 'normal',
        foodPreference: 'non-veg'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.age || !formData.weight || !formData.height) {
            alert("Please fill in all required fields.");
            return;
        }
        onGenerate(formData);
    };

    return (
        <form className="diet-form" onSubmit={handleSubmit}>
            <h2>Your Details</h2>

            <div className="form-group">
                <label>Age (years)</label>
                <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="e.g. 30"
                    required
                />
            </div>

            <div className="form-group">
                <label>Weight (kg)</label>
                <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="e.g. 75"
                    required
                />
            </div>

            <div className="form-group">
                <label>Height (cm)</label>
                <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    placeholder="e.g. 175"
                    required
                />
            </div>

            <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
            </div>

            <div className="form-group">
                <label>Activity Level</label>
                <select name="activity" value={formData.activity} onChange={handleChange}>
                    <option value="sedentary">Sedentary (Little/no exercise)</option>
                    <option value="light">Lightly Active (1-3 days/week)</option>
                    <option value="moderate">Moderately Active (3-5 days/week)</option>
                    <option value="active">Active (6-7 days/week)</option>
                    <option value="very_active">Very Active (Physical job/training)</option>
                </select>
            </div>

            <div className="form-group">
                <label>Goal Speed</label>
                <select name="goalSpeed" value={formData.goalSpeed} onChange={handleChange}>
                    <option value="slow">Slow & Steady (0.25 kg/week)</option>
                    <option value="normal">Normal (0.5 kg/week)</option>
                    <option value="fast">Fast (0.75 kg/week)</option>
                </select>
            </div>

            <div className="form-group">
                <label>Food Preference</label>
                <select name="foodPreference" value={formData.foodPreference} onChange={handleChange}>
                    <option value="non-veg">Non-Vegetarian</option>
                    <option value="veg">Vegetarian</option>
                </select>
            </div>

            <button type="submit" className="submit-btn">
                Generate Plan 🚀
            </button>
        </form>
    );
};

export default Form;
