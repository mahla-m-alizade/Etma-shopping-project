'use client';
import { useState, useEffect, useRef } from 'react';
const Timer = () => {
  const start = 18000;
  const [timeLeft, setTimeLeft] = useState(start);
  const timerRef = useRef(timeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      timerRef.current -= 1;

      if (timerRef.current >= 0) {
        setTimeLeft(timerRef.current);
      }
    }, 1000);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-1 text-primary text-sm font-medium w">
      <div className="w-[26px] h-[26px] bg-slate-50 rounded-md flex items-center justify-center">
        {formatNumber(seconds)}
      </div>
      <span className="text-slate-50">:</span>
      <div className="w-[26px] h-[26px] bg-slate-50 rounded-md flex items-center justify-center">
        {formatNumber(minutes)}
      </div>
      <span className="text-slate-50">:</span>
      <div className="w-[26px] h-[26px] bg-slate-50 rounded-md flex items-center justify-center">
        {formatNumber(hours)}
      </div>
    </div>
  );
};

export default Timer;
