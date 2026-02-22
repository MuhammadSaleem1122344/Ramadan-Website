import { useEffect, useState } from "react";
import useCountdown from "../hooks/useCountdown";
import "../styles/hero.css";

function Hero() {
  const { hours, minutes, seconds, totalSeconds } = useCountdown(18);
  const [greeting, setGreeting] = useState("");
  const [mode, setMode] = useState("iftar");
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    "Indeed, with hardship comes ease. – Quran 94:6",
    "Allah is with the patient. – Quran 2:153",
    "And He found you lost and guided you. – Quran 93:7",
  ];

  // Greeting + Mode detection
  useEffect(() => {
    const hour = new Date().getHours();

    if (hour < 12) setGreeting("Good Morning 🌤️");
    else if (hour < 18) setGreeting("Good Afternoon ☀️");
    else setGreeting("Good Evening 🌙");

    if (hour < 5) setMode("sehri");
    else setMode("iftar");
  }, []);

  // Auto quote rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Progress (assuming 24h countdown logic)
  const progress = (totalSeconds / (24 * 3600)) * 100;

  return (
    <section className={`hero ${mode}`}>
      <div className="hero-overlay"></div>
      <div className="stars"></div>

      <div className="hero-content">
        <p className="greeting">{greeting}</p>

        <h1 className="hero-title">
          Ramadan Kareem <span className="moon-emoji">🌙</span>
        </h1>

        <p className="hero-subtitle">
          {mode === "iftar" ? "Iftar Countdown 🕌" : "Sehri Countdown 🌅"}
        </p>

        <div className="countdown-card">
          <div className="countdown">
            <TimeBox value={hours} label="Hours" />
            <TimeBox value={minutes} label="Minutes" />
            <TimeBox value={seconds} label="Seconds" />
          </div>

          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${100 - progress}%` }}
            ></div>
          </div>
        </div>

        <p className="quote">{quotes[quoteIndex]}</p>
      </div>

      <div className="moon"></div>
    </section>
  );
}

function TimeBox({ value, label }) {
  return (
    <div className="time-box">
      <span className="flip">{value}</span>
      <small>{label}</small>
    </div>
  );
}

export default Hero;