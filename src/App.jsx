import { useEffect, useState } from "react";
import CounterControls from "./components/CounterControls";
import CounterDisplay from "./components/CounterDisplay";
import CounterMessages from "./components/CounterMessages";
// import CounterDisplay from "./CounterDisplay";
// import CounterControls from "./CounterControls";
// import CounterMessages from "./CounterMessages";

function App() {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem("counter")) || 0;
  });

  useEffect(() => {
    localStorage.setItem("counter", count);
  }, [count]);

  const showText = (count) => {
    if (count > 0) return "El número es positivo ";
    if (count < 0) return "El número es negativo ";
    return "El número es cero ";
  };

  const reset = () => {
    setCount(0);
    localStorage.removeItem("counter");
  };

  return (
    <div className="container">
      <CounterDisplay count={count} />
      <CounterControls setCount={setCount} reset={reset} />
      <CounterMessages count={count} showText={showText} />
    </div>
  );
}

export default App;
