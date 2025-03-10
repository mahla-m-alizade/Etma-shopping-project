
import React, { useEffect, useState } from "react";

const CountdownTimer = ({ onRestart, text, handleGetCode }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerEnded, setIsTimerEnded] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsTimerEnded(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleRestart = () => {
    setTimeLeft(60);
    setIsTimerEnded(false);

    if (typeof onRestart === "function") {
      onRestart();
    }

    if (typeof handleGetCode === "function") {
      handleGetCode();
    }

  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div>
      {isTimerEnded ? (
        <button onClick={handleRestart} className="text-base text-blue-600">
          {text}
        </button>
      ) : (
        <h2 className="text-base text-gray-700">{formatTime(timeLeft)}</h2>
      )}
    </div>
  );
};

export default CountdownTimer;
