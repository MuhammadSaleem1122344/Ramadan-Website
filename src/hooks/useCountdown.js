import { useEffect, useState } from "react";

export default function useCountdown(targetHour = 18) {
  const calculateTime = () => {
    const now = new Date();
    const target = new Date();
    target.setHours(targetHour, 0, 0);

    if (now > target) target.setDate(target.getDate() + 1);

    const diff = target - now;

    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}