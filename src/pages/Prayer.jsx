import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const cities = ["Karachi", "Digri", "Lahore", "Islamabad"];
const country = "Pakistan";
const AZAN_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

function PrayerTimesApp() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [prayers, setPrayers] = useState({});
  const [date, setDate] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");
  const [countdown, setCountdown] = useState("");
  const [sehriIftar, setSehriIftar] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const azanAudio = useRef(new Audio(AZAN_URL));
  const azanPlayedRef = useRef({});

  const fetchPrayerTimes = (city) => {
    axios
      .get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`)
      .then((res) => {
        setPrayers(res.data.data.timings);
        azanPlayedRef.current = {};
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    setDate(new Date().toDateString());
    fetchPrayerTimes(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!prayers) return;
      const now = new Date();
      let next = "";
      let minDiff = Infinity;

      Object.entries(prayers).forEach(([name, time]) => {
        const [h, m] = time.split(":").map(Number);
        const prayerDate = new Date();
        prayerDate.setHours(h, m, 0, 0);
        let diff = prayerDate - now;
        if (diff < 0) diff += 24 * 60 * 60 * 1000;

        if (diff < minDiff) {
          minDiff = diff;
          next = name;
        }

        if (now.getHours() === h && now.getMinutes() === m && !azanPlayedRef.current[name]) {
          azanAudio.current.play();
          azanPlayedRef.current[name] = true;
        }
      });

      const hours = Math.floor(minDiff / 3600000);
      const minutes = Math.floor((minDiff % 3600000) / 60000);
      const seconds = Math.floor((minDiff % 60000) / 1000);

      setNextPrayer(next);
      setCountdown(`${hours}h ${minutes}m ${seconds}s`);

      // Sehri/Iftar
      if (prayers["Fajr"] && prayers["Maghrib"]) {
        const [fh, fm] = prayers["Fajr"].split(":").map(Number);
        const [mh, mm] = prayers["Maghrib"].split(":").map(Number);

        const sehriTime = new Date();
        sehriTime.setHours(fh, fm, 0, 0);
        let diffSehri = sehriTime - now;
        if (diffSehri < 0) diffSehri += 24 * 60 * 60 * 1000;

        const iftarTime = new Date();
        iftarTime.setHours(mh, mm, 0, 0);
        let diffIftar = iftarTime - now;
        if (diffIftar < 0) diffIftar += 24 * 60 * 60 * 1000;

        setSehriIftar(
          diffSehri < diffIftar
            ? `⏳ Sehri in ${Math.floor(diffSehri / 3600000)}h ${Math.floor((diffSehri % 3600000) / 60000)}m`
            : `🌙 Iftar in ${Math.floor(diffIftar / 3600000)}h ${Math.floor((diffIftar % 3600000) / 60000)}m`
        );
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [prayers]);

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        minHeight: "100vh",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: darkMode
          ? "linear-gradient(135deg, #0f172a, #203a43, #2c5364)"
          : "linear-gradient(135deg, #f6d365, #fda085, #f6d365)",
        color: darkMode ? "#fff" : "#0f172a",
        transition: "0.5s",
      }}
    >
      <h1 style={{ fontSize: "3rem", textShadow: "2px 2px 15px rgba(0,0,0,0.4)", marginBottom: "10px" }}>
        🕌 Ramadan Prayer Times
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "20px", letterSpacing: "1px" }}>{date}</p>

      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          marginBottom: "25px",
          padding: "12px 28px",
          borderRadius: "25px",
          border: "none",
          background: darkMode ? "#facc15" : "#0f172a",
          color: darkMode ? "#0f172a" : "#fff",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
          transition: "0.3s",
        }}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
        <label style={{ fontWeight: "bold", fontSize: "1.1rem" }}>Select City:</label>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "15px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "1rem",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
          }}
        >
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {sehriIftar && (
        <div
          style={{
            marginBottom: "25px",
            fontSize: "1.3rem",
            padding: "12px 28px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(15px)",
            fontWeight: "bold",
            boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
            textAlign: "center",
          }}
        >
          {sehriIftar}
        </div>
      )}

      {nextPrayer && (
        <div
          style={{
            marginBottom: "30px",
            fontSize: "1.2rem",
            padding: "12px 28px",
            borderRadius: "25px",
            background: "rgba(250,204,21,0.15)",
            color: "#fff",
            fontWeight: "bold",
            textAlign: "center",
            boxShadow: "0 15px 35px rgba(250,204,21,0.6)",
          }}
        >
          ⏰ Next Prayer: <strong>{nextPrayer}</strong> in {countdown}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "25px",
          width: "100%",
          maxWidth: "900px",
        }}
      >
        {Object.entries(prayers).map(([name, time]) => (
          <div
            key={name}
            style={{
              background: "rgba(255,255,255,0.05)",
              borderRadius: "25px",
              padding: "25px",
              backdropFilter: "blur(15px)",
              textAlign: "center",
              cursor: "pointer",
              border: name === nextPrayer ? "2px solid #facc15" : "2px solid rgba(255,255,255,0.2)",
              transform: name === nextPrayer ? "scale(1.08)" : "scale(1)",
              boxShadow: name === nextPrayer
                ? "0 15px 40px rgba(250,204,21,0.5)"
                : "0 8px 25px rgba(0,0,0,0.2)",
              transition: "all 0.4s ease",
            }}
          >
            <h2 style={{ fontSize: "1.3rem", marginBottom: "12px", textTransform: "capitalize", color: name === nextPrayer ? "#facc15" : "#fff" }}>{name}</h2>
            <p style={{ fontSize: "1.6rem", fontWeight: "700" }}>{time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PrayerTimesApp;