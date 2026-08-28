import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (height === "" || weight === "") {
      setBmi(null);
      setCategory("Please enter height and weight");
      return;
    }

    const heightInMeters = Number(height) / 100;
    const weightInKg = Number(weight);

    const bmiValue =
      weightInKg / (heightInMeters * heightInMeters);

    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal Weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const clearCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="app">

      <header>
        <h1>BMI Calculator</h1>
        <p>Body Mass Index Calculator using React</p>
      </header>

      <main>
        <div className="bmi-card">

          <h2>Calculate Your BMI</h2>

          <div className="input-group">
            <label>Height (cm)</label>

            <input
              type="number"
              placeholder="Enter your height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Weight (kg)</label>

            <input
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="button-group">

            <button
              className="calculate-btn"
              onClick={calculateBMI}
            >
              Calculate BMI
            </button>

            <button
              className="clear-btn"
              onClick={clearCalculator}
            >
              Clear
            </button>

          </div>

          {bmi && (
            <div className="result">

              <h3>Your BMI</h3>

              <div className="bmi-value">
                {bmi}
              </div>

              <p className="category">
                {category}
              </p>

            </div>
          )}

          <div className="info">

            <h3>BMI Categories</h3>

            <p>Below 18.5 - Underweight</p>
            <p>18.5 - 24.9 - Normal Weight</p>
            <p>25 - 29.9 - Overweight</p>
            <p>30 and above - Obese</p>

          </div>

        </div>
      </main>

      <footer>
        <p>
          Designed by <strong>Deetchana S</strong> |
          Reg No: 212224220021
        </p>
      </footer>

    </div>
  );
}

export default App;