import { useState, useEffect, useRef } from 'react';

export const useTimer = (expiresAt, totalDuration, onExpire) => {
  const [timeLeft, setTimeLeft] = useState(totalDuration || 30);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!expiresAt) return;

    const targetTime = new Date(expiresAt).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diffMs = targetTime - now;
      const secondsLeft = Math.max(0, diffMs / 1000);

      setTimeLeft(secondsLeft);

      if (secondsLeft <= 0) {
        if (onExpireRef.current) {
          onExpireRef.current();
        }
        clearInterval(timerInterval);
      }
    };

    updateTimer();
    const timerInterval = setInterval(updateTimer, 100);

    return () => clearInterval(timerInterval);
  }, [expiresAt, totalDuration]);

  const percentage = Math.min(
    100,
    Math.max(0, (timeLeft / (totalDuration || 30)) * 100)
  );

  return {
    timeLeft: Math.ceil(timeLeft),
    exactSeconds: parseFloat(timeLeft.toFixed(1)),
    percentage,
    isUrgent: timeLeft <= 5,
  };
};
