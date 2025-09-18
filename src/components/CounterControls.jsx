const CounterControls = ({ setCount, reset }) => {
  return (
    <div className="btn-container">
      <button
        className="btn"
        onClick={() => setCount((prevState) => prevState + 1)}
      >
        ➕
      </button>
      <button
        className="btn"
        onClick={() => setCount((prevState) => prevState - 1)}
      >
        ➖
      </button>
      <button className="btn" onClick={() => reset()}>
        Reset
      </button>
    </div>
  );
};

export default CounterControls;
