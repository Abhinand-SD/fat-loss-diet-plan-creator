import { useState } from 'react';
import Form from './components/Form';
import DietPlan from './components/DietPlan';
import { calculateBMR, calculateTDEE, calculateTargetCalories, calculateWaterIntake } from './utils/calculator';
import { generateWeeklyPlan } from './utils/keralaDietData';

function App() {
  const [result, setResult] = useState(null);

  const handleGenerate = (data) => {
    const bmr = calculateBMR(parseFloat(data.weight), parseFloat(data.height), parseFloat(data.age), data.gender);
    const tdee = calculateTDEE(bmr, data.activity);
    const targetCalories = calculateTargetCalories(tdee, data.goalSpeed);
    const water = calculateWaterIntake(parseFloat(data.weight));

    // Generate menu for the week
    const weeklyPlan = generateWeeklyPlan(targetCalories, data.foodPreference);

    setResult({
      calories: targetCalories,
      water: water,
      weekSchedule: weeklyPlan
    });
  };

  return (
    <div className={`app-container ${result ? 'plan-view' : ''}`}>
      <header className="app-header">
        <h1>Fat Loss Diet Creator</h1>
        <p>Simple • Kerala Style • Effective</p>
      </header>

      <main>
        {!result ? (
          <Form onGenerate={handleGenerate} />
        ) : (
          <DietPlan planData={result} onReset={() => setResult(null)} />
        )}
      </main>

      <footer>
        <p>Consult a doctor before starting any new diet.</p>
      </footer>
    </div>
  );
}

export default App;
