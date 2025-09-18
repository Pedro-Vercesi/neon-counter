const CounterDisplay = ({ count }) => {
  return (
    <>
      <h1>NEON COUNT</h1>
      <h2 className={count > 0 ? "green" : count < 0 ? "red" : "grey"}>
        Conteo: {count}
      </h2>
    </>
  );
};

export default CounterDisplay;
