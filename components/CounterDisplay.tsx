type CounterDisplayProps = {
  num: number;
  func: () => void;
};

const CounterDisplay = (props: CounterDisplayProps) => {
  return (
    <div>
      <h1>{props.num}</h1>
      <button onClick={props.func}>++</button>
    </div>
  );
};

export default CounterDisplay;
