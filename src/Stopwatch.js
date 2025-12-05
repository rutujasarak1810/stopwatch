import React, { useState, useEffect } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState(0); // in seconds
  const [status, setStatus] = useState("stopped"); 
  // "stopped" | "running" | "paused"

  useEffect(() => {
    let intervalId;

    if (status === "running") {
      intervalId = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    // Cleanup: clear interval whenever status changes or component unmounts
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [status]);

  const handleStart = () => {
    setTime(0);          // start from 0
    setStatus("running");
  };

  const handleStop = () => {
    setTime(0);          // reset to 0
    setStatus("stopped");
  };

  const handlePause = () => {
    if (status === "running") {
      setStatus("paused");
    }
  };

  const handleResume = () => {
    if (status === "paused") {
      setStatus("running");
    }
  };

  return (
    <div
      style={{
        maxWidth: "300px",
        margin: "20px auto",
        padding: "16px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        textAlign: "center",
        fontFamily: "sans-serif"
      }}
    >
      <h2>Stopwatch</h2>
      <h1>{time} s</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
        <button onClick={handleStart} disabled={status === "running"}>
          Start
        </button>
        <button onClick={handleStop} disabled={status === "stopped" && time === 0}>
          Stop
        </button>
        <button onClick={handlePause} disabled={status !== "running"}>
          Pause
        </button>
        <button onClick={handleResume} disabled={status !== "paused"}>
          Resume
        </button>
      </div>

      <p style={{ marginTop: "8px", fontSize: "12px", color: "#555" }}>
        Status: <strong>{status}</strong>
      </p>
    </div>
  );
};

export default Stopwatch;