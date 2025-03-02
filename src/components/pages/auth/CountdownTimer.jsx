import React, { useEffect, useState } from "react";

const CountdownTimer = ({ onRestart, text, handleGetCode }) => {
  const [timeLeft, setTimeLeft] = useState(60); // زمان شروع (دو دقیقه)
  const [isTimerEnded, setIsTimerEnded] = useState(false); // وضعیت اتمام تایمر

  useEffect(() => {
    if (timeLeft === 0) {
      setIsTimerEnded(true);
      return; // وقتی زمان تمام شد، تایمر متوقف می‌شود
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer); // پاک کردن تایمر هنگام آن‌مانت
  }, [timeLeft]);

  const handleRestart = () => {
    setTimeLeft(60); // ریست تایمر به دو دقیقه
    setIsTimerEnded(false);
    if (isTimerEnded && typeof onRestart === "function") {
      onRestart(); // اجرای فانکشن ریستارت پاس‌شده از props
      handleGetCode()
    }
  };

  // تبدیل ثانیه‌ها به دقیقه و ثانیه
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div>
      {isTimerEnded ? (
        <button onClick={handleRestart} className="text-base">{text}</button>
      ) : (
        <h2 className="text-base">{formatTime(timeLeft)}</h2>
      )}
    </div>
  );
};

export default CountdownTimer;
