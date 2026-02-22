import { useState, useEffect } from "react";
import axios from "axios";

function RamadanCalendar() {
  const [city, setCity] = useState("Karachi");
  const [country, setCountry] = useState("Pakistan");
  const [calendar, setCalendar] = useState([]);
  const [ramadanDay, setRamadanDay] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date();

  const popularCities = [
    "Karachi",
    "Lahore",
    "Islamabad",
    "Digri",
    "Hyderabad",
    "Multan",
  ];

  // Extract HH:MM from API timing
  const formatTime = (timeString) => {
    const match = timeString.match(/\d{2}:\d{2}/);
    return match ? match[0] : timeString;
  };

  const fetchRamadanData = async (selectedCity, selectedCountry) => {
    try {
      setLoading(true);
      setError("");

      // Current Hijri date
      const hijriRes = await axios.get(
        `https://api.aladhan.com/v1/gToH?date=${today.getDate()}-${
          today.getMonth() + 1
        }-${today.getFullYear()}`
      );

      const hijriMonth = hijriRes.data.data.hijri.month.number;
      const hijriYear = hijriRes.data.data.hijri.year;
      const currentHijriDay = parseInt(hijriRes.data.data.hijri.day);

      let targetYear = hijriYear;
      if (hijriMonth > 9) targetYear = hijriYear + 1;

      if (hijriMonth === 9) setRamadanDay(currentHijriDay);
      else setRamadanDay(null);

      // Fetch Ramadan calendar
      const res = await axios.get(
        `https://api.aladhan.com/v1/hijriCalendarByCity?city=${selectedCity}&country=${selectedCountry}&method=2&month=9&year=${targetYear}`
      );

      const ramadanDays = res.data.data.map((day) => ({
        day: parseInt(day.date.hijri.day),
        sehri: formatTime(day.timings.Fajr),
        iftar: formatTime(day.timings.Maghrib),
      }));

      setCalendar(ramadanDays);
      setCity(selectedCity);
      setCountry(selectedCountry);
      setLoading(false);
    } catch (err) {
      setError("Unable to fetch Ramadan timings.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRamadanData(city, country);
  }, []);

  const handleCityChange = (selectedCity) => {
    fetchRamadanData(selectedCity, country);
  };

  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <h2 style={styles.title}>🌙 Ramadan Calendar</h2>
        <p style={styles.subtitle}>
          📍 {city}, {country}
        </p>
      </div>

      {/* City Selector */}
      <div style={styles.citySelector}>
        {popularCities.map((c) => (
          <button
            key={c}
            onClick={() => handleCityChange(c)}
            style={{
              ...styles.cityButton,
              background: c === city ? "#facc15" : "rgba(255,255,255,0.1)",
              color: c === city ? "#000" : "#fff",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && <p style={styles.loadingText}>🌙 Loading timings...</p>}
      {error && <p style={styles.errorText}>{error}</p>}

      <div style={styles.grid}>
        {calendar.map((day) => {
          const isToday = day.day === ramadanDay;

          return (
            <div
              key={day.day}
              style={{
                ...styles.card,
                border: isToday
                  ? "2px solid #facc15"
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: isToday
                  ? "0 0 20px #facc15"
                  : "0 10px 20px rgba(0,0,0,0.4)",
                transform: isToday ? "scale(1.05)" : "scale(1)",
              }}
            >
              <h3 style={styles.day}>Ramadan {day.day}</h3>
              <div style={styles.times}>
                <div>🌅 Sehri</div>
                <strong>{day.sehri}</strong>
              </div>
              <div style={styles.times}>
                <div>🌇 Iftar</div>
                <strong>{day.iftar}</strong>
              </div>
              {isToday && <p style={styles.today}>✨ Today</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default RamadanCalendar;

/* ---------- STYLES ---------- */

const styles = {
  section: {
    padding: "80px 6%",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    minHeight: "100vh",
    color: "white",
  },

  header: {
    textAlign: "center",
    marginBottom: "40px",
  },

  title: {
    fontSize: "38px",
    fontWeight: "800",
    background: "linear-gradient(to right, #facc15, #fff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    opacity: 0.7,
    marginTop: "8px",
  },

  citySelector: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "40px",
  },

  cityButton: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
  },

  card: {
    padding: "25px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(15px)",
    transition: "0.3s",
    textAlign: "center",
  },

  day: {
    fontSize: "20px",
    marginBottom: "15px",
  },

  times: {
    marginBottom: "12px",
    fontSize: "15px",
    opacity: 0.9,
    display: "flex",
    justifyContent: "space-between",
  },

  today: {
    marginTop: "10px",
    color: "#facc15",
    fontWeight: "600",
  },

  loadingText: {
    textAlign: "center",
    marginBottom: "20px",
  },

  errorText: {
    textAlign: "center",
    color: "red",
    marginBottom: "20px",
  },
};