# Ex.06 - BMI Calculator Using React
## Date: 28.08.2026
## Aim 

To design and develop a responsive and interactive Body Mass Index (BMI) Calculator using React that accepts the user's height and weight and calculates the BMI to determine the corresponding BMI category.


## Technologies Used

* React
* JavaScript
* HTML
* CSS
* Vite

## Algorithm

1. Start the React application.
2. Create input fields to accept height in centimeters and weight in kilograms.
3. Store the entered values using the React `useState()` Hook.
4. Convert the height from centimeters to meters.
5. Calculate BMI using the formula: BMI = Weight / (Height × Height).
6. Compare the calculated BMI with the standard BMI ranges.
7. Display the calculated BMI value.
8. Display the corresponding category as Underweight, Normal Weight, Overweight, or Obese.
9. Provide a Clear button to reset the input fields and result.
10. Stop.

## Working Principle

The BMI Calculator accepts the user's height and weight as input. React's `useState()` Hook is used to store and update these values. When the user clicks the Calculate BMI button, the application converts the height into meters and calculates BMI using the formula:

**BMI = Weight (kg) / Height² (m²)**

The calculated BMI is then compared with standard BMI ranges and the appropriate category is displayed.

## Program
### main.jsx:
```
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```

### App.jsx:
```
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
```

### App.css:
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: serif;
  background: linear-gradient(135deg, #ffe5ec, #e0f7fa, #fff3cd);
}


.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}


header {
  background: linear-gradient(135deg, #cdb4db, #a2d2ff);
  color: #3d405b;
  text-align: center;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

header h1 {
  font-size: 32px;
  margin-bottom: 8px;
}

header p {
  font-size: 16px;
}


main {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}


.bmi-card {
  width: 430px;
  max-width: 100%;
  background: rgba(255, 255, 255, 0.9);
  padding: 30px;
  border-radius: 25px;
  box-shadow: 0 12px 35px rgba(100, 100, 120, 0.2);
  border: 3px solid #ffffff;
}

.bmi-card h2 {
  text-align: center;
  color: #6d597a;
  margin-bottom: 25px;
  font-size: 26px;
}


.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  color: #6d597a;
  font-weight: bold;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  padding: 14px;
  border: 2px solid #bde0fe;
  border-radius: 12px;
  font-size: 16px;
  outline: none;
  background: #f8fbff;
  color: #555;
}

.input-group input:focus {
  border-color: #a2d2ff;
  box-shadow: 0 0 8px rgba(162, 210, 255, 0.5);
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.button-group button {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.calculate-btn {
  background: #ffafcc;
  color: #5a3d4d;
}

.calculate-btn:hover {
  background: #ff8fab;
  transform: translateY(-2px);
}

.clear-btn {
  background: #bde0fe;
  color: #3d536b;
}

.clear-btn:hover {
  background: #a2d2ff;
  transform: translateY(-2px);
}


.result {
  text-align: center;
  background: linear-gradient(
    135deg,
    #ffc8dd,
    #cdb4db
  );
  padding: 20px;
  margin-top: 25px;
  border-radius: 18px;
  border: 2px solid #ffffff;
}

.result h3 {
  color: #5a3d5c;
  margin-bottom: 8px;
}

.bmi-value {
  font-size: 44px;
  font-weight: bold;
  color: #6d597a;
}

.category {
  font-size: 20px;
  font-weight: bold;
  color: #5a3d5c;
  margin-top: 8px;
}


.info {
  background: #fff8e7;
  margin-top: 20px;
  padding: 18px;
  border-radius: 15px;
  border-left: 6px solid #ffd166;
}

.info h3 {
  color: #6d597a;
  margin-bottom: 10px;
}

.info p {
  color: #666;
  margin: 8px 0;
  padding: 5px;
}

.info p:nth-child(2) {
  background: #ffd6e0;
  border-radius: 8px;
}

.info p:nth-child(3) {
  background: #d8f3dc;
  border-radius: 8px;
}

.info p:nth-child(4) {
  background: #fff1b6;
  border-radius: 8px;
}

.info p:nth-child(5) {
  background: #ffccd5;
  border-radius: 8px;
}


footer {
  background: linear-gradient(135deg, #a2d2ff, #cdb4db);
  color: #3d405b;
  text-align: center;
  padding: 18px;
  font-size: 15px;
}

footer strong {
  color: #5a3d5c;
}


@media (max-width: 500px) {
  header h1 {
    font-size: 26px;
  }

  .bmi-card {
    padding: 20px;
  }

  .button-group {
    flex-direction: column;
  }

  .bmi-value {
    font-size: 36px;
  }
}
```

## Output
![alt text](<Screenshot (278).png>)
![alt text](<Screenshot (279).png>)
![alt text](<Screenshot (280).png>)

## Result

Thus, the BMI Calculator was successfully designed and developed using React. The application successfully accepts height and weight values, calculates the BMI, and displays the corresponding BMI category in a responsive user interface.

