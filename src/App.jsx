import { useEffect, useState } from "react";

const s = {
  page: {
    margin: "40px auto",
    maxWidth: 480,
    fontFamily: "monospace",
    color: "green",
  },
  btnContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "20px 0",
    gap: "10px",
  },
  btn: {
    background: "none",
    padding: "20px 40px",
    fontSize: 24,
    borderRadius: 5,
  },
  bar: {
    height: 5,
    width: "100%",
    backgroundColor: "#aaa",
    marginBottom: 20,
    overflow: "hidden",
    borderRadius: 20,
  },
  done: {
    fontSize: 22,
    color: "#e63946",
    margin: "10px 0 0",
    fontWeight: 600,
    textAlign: "center",
  },
};

function App() {
  const initialTimer = 30;
  const [timer, setTimer] = useState(initialTimer);
  const [running, setRunning] = useState(false);

  useEffect(
    function () {
      if (!running) return;
      if (timer === 0) {
        setRunning(false);
        return;
      }
      const id = setInterval(function () {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => {
        clearInterval(id);
      };
    },
    [running, timer],
  );

  const pct = (timer / initialTimer) * 100;
  const color = timer > 15 ? "#2a9d8f" : timer > 5 ? "#f39c12" : "#e63946";

  const timerDiv = {
    width: 300,
    height: 300,
    border: `8px solid ${color}`,
    margin: "0 auto",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    fontSize: 90,
    fontWeight: 600,
    color: color,
  };
  const fill = {
    background: color,
    width: `${pct}%`,
    height: "100%",
    transition: "width 1s linear, background .5s",
  };
  return (
    <div style={s.page}>
      <div style={s.bar}>
        <div style={fill}></div>
      </div>
      <div style={timerDiv}>{timer}</div>
      <div style={s.btnContainer}>
        <button style={s.btn} onClick={() => setRunning((r) => !r)}>
          {running ? "Pause" : timer === 0 ? "Done" : "Start"}
        </button>
        <button
          style={s.btn}
          onClick={() => {
            setTimer(initialTimer);
            setRunning(false);
          }}
        >
          Reset
        </button>
      </div>
      {timer === 0 && <p style={s.done}>⏱ Time's up!</p>}
    </div>
  );
}

export default App;
