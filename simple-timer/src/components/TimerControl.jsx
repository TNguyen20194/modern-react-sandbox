import Button from "./Button";

const TimerControl = ({ isRunning, onToggle, onReset }) => {
  return (
    <>
      <Button
        onClick={onToggle}
        className="mt-3 bg-green-500 text-white px-4 py-2 rounded hover:ng-green-600 mr-3"
      >
        {isRunning ? "Pause" : "Start"}
      </Button>

      <Button
        onClick={onReset}
        className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:ng-red-600"
      >
        Reset
      </Button>
    </>
  );
};

export default TimerControl;
