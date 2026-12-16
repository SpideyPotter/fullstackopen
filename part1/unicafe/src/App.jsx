import { useState } from "react";

const Statistic = ({ good, bad, neutral }) => {
  const total = good + bad + neutral;
  const average = total === 0 ? 0 : (good - bad) / total;
  const positive = total === 0 ? 0 : (good / total) * 100;

  return (
    <div>
      <h1>Statistics</h1>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div>Good {good}</div>
        <div>Neutral {neutral}</div>
        <div>Bad {bad}</div>
        <div>Total {total}</div>
        <div>Average {average}</div>
        <div>Positive {positive} %</div>
      </div>
    </div>
  );
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div>
      <h1>give feedback</h1>
      <div style={{ display: "flex" }}>
        <button onClick={() => setGood(good + 1)}> good</button>
        <button onClick={() => setNeutral(neutral + 1)}>nuetral</button>
        <button onClick={() => setBad(bad + 1)}>bad</button>
      </div>
      <Statistic good={good} neutral={neutral} bad={bad} />
    </div>
  );
};

export default App;
