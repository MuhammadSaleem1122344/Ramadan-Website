import { useState, useEffect } from "react";
// Random responsive background from Unsplash
const prayerBg = "https://images.unsplash.com/photo-1587609889245-354a118de8a3?auto=format&fit=crop&w=1920&q=80";

function PrayerTimes() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState(null);
  const [hoursLeft, setHoursLeft] = useState(0);
  const [minutesLeft, setMinutesLeft] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const prayers = [
    { name: "Fajr", time: "05:15" },
    { name: "Dhuhr", time: "12:30" },
    { name: "Asr", time: "16:45" },
    { name: "Maghrib", time: "18:50" },
    { name: "Isha", time: "20:15" },
  ];

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Convert HH:MM to Date object today
  const getPrayerDate = (timeStr) => {
    const [h, m] = timeStr.split(":");
    const date = new Date();
    date.setHours(parseInt(h), parseInt(m), 0, 0);
    return date;
  };

  // Determine next prayer
  useEffect(() => {
    const upcoming =
      prayers.find((p) => getPrayerDate(p.time) > currentTime) || prayers[0];
    setNextPrayer(upcoming);
  }, [currentTime]);

  // Countdown to next prayer
  useEffect(() => {
    if (!nextPrayer) return;

    const updateCountdown = () => {
      const prayerDate = getPrayerDate(nextPrayer.time);
      if (prayerDate < new Date()) prayerDate.setDate(prayerDate.getDate() + 1);

      const diff = Math.floor((prayerDate - new Date()) / 1000);
      setHoursLeft(Math.floor(diff / 3600));
      setMinutesLeft(Math.floor((diff % 3600) / 60));
      setSecondsLeft(Math.floor(diff % 60));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextPrayer]);

  const totalSeconds = hoursLeft * 3600 + minutesLeft * 60 + secondsLeft;
  const maxSeconds = 24 * 3600;
  const progress = (totalSeconds / maxSeconds) * 100;

  const formatTime = (timeStr) => {
    const [h, m] = timeStr.split(":");
    const hour = parseInt(h);
    const ampm = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${formattedHour}:${m} ${ampm}`;
  };

  return (
    <div style={{ ...styles.section, backgroundImage: `url(${prayerBg})` }}>
      <div style={styles.overlay}></div>

      <h2 style={styles.title}>🕌 Prayer Times (Digri, PK)</h2>

      {/* Prayer Cards */}
      <div style={styles.cards}>
        {prayers.map((p) => {
          const isNext = nextPrayer?.name === p.name;
          return (
            <div
              key={p.name}
              style={{
                ...styles.card,
                border: isNext
                  ? "2px solid #facc15"
                  : "2px solid rgba(255,255,255,0.2)",
                background: isNext
                  ? "rgba(250,204,21,0.15)"
                  : "rgba(255,255,255,0.05)",
                boxShadow: isNext
                  ? "0 0 25px rgba(250,204,21,0.6)"
                  : "0 10px 30px rgba(0,0,0,0.4)",
              }}
            >
              <h3 style={styles.prayerName}>{p.name}</h3>
              <p style={styles.prayerTime}>{formatTime(p.time)}</p>
              {isNext && <small style={styles.nextText}>Next Prayer</small>}
            </div>
          );
        })}
      </div>

      {/* Countdown Circle */}
      {nextPrayer && (
        <div style={styles.countdownWrapper}>
          <svg width="220" height="220">
            <circle
              cx="110"
              cy="110"
              r="100"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="110"
              cy="110"
              r="100"
              stroke="#facc15"
              strokeWidth="12"
              fill="none"
              strokeDasharray={2 * Math.PI * 100}
              strokeDashoffset={(2 * Math.PI * 100 * (100 - progress)) / 100}
              strokeLinecap="round"
              style={{ transition: "0.5s ease", transform: "rotate(-90deg)", transformOrigin: "center" }}
            />
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="white"
              fontSize="22px"
              fontWeight="bold"
            >
              {`${hoursLeft.toString().padStart(2, "0")}h ${minutesLeft
                .toString()
                .padStart(2, "0")}m ${secondsLeft
                .toString()
                .padStart(2, "0")}s`}
            </text>
          </svg>
          <p style={{ color: "#facc15", marginTop: "12px", fontWeight: "600" }}>
            Countdown to {nextPrayer.name}
          </p>
        </div>
      )}
    </div>
  );
}

export default PrayerTimes;

const styles = {
  section: {
    position: "relative",
    padding: "60px 10%",
    textAlign: "center",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
    color: "white",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    zIndex: 1,
  },
  title: { fontSize: "30px", marginBottom: "40px", fontWeight: "700", zIndex: 2, position: "relative" },
  cards: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "25px",
    marginBottom: "50px",
    position: "relative",
    zIndex: 2,
  },
  card: {
    padding: "25px 20px",
    borderRadius: "20px",
    minWidth: "140px",
    backdropFilter: "blur(15px)",
    transition: "0.4s",
    textAlign: "center",
    zIndex: 2,
  },
  prayerName: { fontSize: "20px", fontWeight: "600", marginBottom: "10px" },
  prayerTime: { fontSize: "18px", opacity: 0.85 },
  nextText: { marginTop: "8px", fontSize: "13px", color: "#facc15", fontWeight: "bold" },
  countdownWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    zIndex: 2,
    position: "relative",
  },
};