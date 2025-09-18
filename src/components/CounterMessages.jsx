const CounterMessages = ({ count, showText }) => {
  return (
    <div className="text-container">
      <p>{showText(count)}</p>
    </div>
  );
};

export default CounterMessages;
