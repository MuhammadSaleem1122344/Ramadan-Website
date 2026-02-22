import React, { useState, useEffect } from "react";
import axios from "axios";

// ---------- SearchBar ----------
const SearchBar = ({ search, setSearch }) => (
  <input
    type="text"
    placeholder="Search Surah..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "100%",
      padding: "14px 20px",
      borderRadius: "30px",
      border: "2px solid rgba(250,204,21,0.8)",
      marginBottom: "20px",
      background: "rgba(255,255,255,0.05)",
      color: "white",
      outline: "none",
      fontSize: "16px",
      textAlign: "center",
      backdropFilter: "blur(5px)",
      transition: "0.3s",
    }}
  />
);

// ---------- NightModeToggle ----------
const NightModeToggle = ({ darkMode, setDarkMode }) => (
  <button
    onClick={() => setDarkMode(!darkMode)}
    style={{
      padding: "10px 20px",
      borderRadius: "20px",
      border: "2px solid rgba(250,204,21,0.8)",
      background: darkMode ? "#facc15" : "#0f172a",
      color: darkMode ? "#0f172a" : "white",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "0.3s",
      marginTop: "10px",
      alignSelf: "center",
    }}
  >
    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
  </button>
);

// ---------- SurahList ----------
const SurahList = ({ surahs, onSelect, selectedNumber }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      maxHeight: "70vh",
      overflowY: "auto",
      width: "100%",
      borderRight: "2px solid rgba(250,204,21,0.5)",
      scrollbarWidth: "thin",
      scrollbarColor: "rgba(250,204,21,0.8) transparent",
    }}
  >
    {surahs.map((surah) => (
      <div
        key={surah.number}
        onClick={() => onSelect(surah.number)}
        style={{
          padding: "12px",
          borderRadius: "12px",
          cursor: "pointer",
          background:
            selectedNumber === surah.number
              ? "rgba(250,204,21,0.25)"
              : "rgba(255,255,255,0.05)",
          border: "1px solid rgba(250,204,21,0.4)",
          textAlign: "center",
          fontWeight: "600",
          fontSize: "14px",
          boxShadow:
            selectedNumber === surah.number
              ? "0 0 15px rgba(250,204,21,0.7)"
              : "0 5px 15px rgba(0,0,0,0.2)",
          transition: "0.3s",
        }}
      >
        {surah.number}. {surah.englishName}
      </div>
    ))}
  </div>
);

// ---------- SurahDetails ----------
const SurahDetails = ({ surahData }) => {
  if (!surahData)
    return (
      <p style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Select a Surah to view
      </p>
    );

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        border: "2px solid rgba(250,204,21,0.8)",
        backdropFilter: "blur(15px)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        maxHeight: "85vh",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#facc15",
          marginBottom: "25px",
          fontSize: "28px",
          fontWeight: "700",
        }}
      >
        {surahData[0].englishName} — {surahData[0].name}
      </h2>

      {["Arabic", "Urdu Translation", "English Translation"].map((lang, idx) => (
        <div key={lang} style={{ marginBottom: "20px" }}>
          <h3
            style={{
              textAlign: "center",
              textDecoration: "underline",
              marginBottom: "12px",
              fontSize: "20px",
              color: "#facc15",
            }}
          >
            {lang}
          </h3>
          {surahData[idx].ayahs.map((ayah, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "12px",
                marginBottom: "8px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <p
                style={{
                  fontSize: lang === "Arabic" ? "22px" : "16px",
                  fontFamily: lang === "Arabic" ? "Amiri, serif" : "Poppins, sans-serif",
                  textAlign: lang === "Arabic" ? "right" : "left",
                  lineHeight: lang === "Arabic" ? 2 : 1.8,
                }}
              >
                {ayah.numberInSurah}. {ayah.text}
              </p>
              {lang === "Arabic" && ayah.audio && (
                <audio
                  controls
                  style={{
                    width: "100%",
                    borderRadius: "8px",
                    marginTop: "8px",
                  }}
                >
                  <source src={ayah.audio} type="audio/mp3" />
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// ---------- Main App ----------
export default function QuranApp() {
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    axios
      .get("https://api.alquran.cloud/v1/surah")
      .then((res) => setSurahs(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredSurahs = surahs
    .sort((a, b) => a.number - b.number)
    .filter((s) => s.englishName.toLowerCase().includes(search.toLowerCase()));

  const selectSurah = (number) => {
    if (number === selectedNumber) return;
    axios
      .get(
        `https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,ur.junagarhi,en.asad`
      )
      .then((res) => {
        setSelectedSurah(res.data.data);
        setSelectedNumber(number);
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
      .catch((err) => console.error(err));
  };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: darkMode
          ? "linear-gradient(135deg, #0f172a, #203a43, #2c5364)"
          : "linear-gradient(135deg, #1e293b, #334155, #475569)",
        color: darkMode ? "white" : "#facc15",
        minHeight: "100vh",
        padding: "20px",
        transition: "0.5s",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Surah List Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "250px",
            minWidth: "220px",
            marginBottom: "20px",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              marginBottom: "20px",
              color: "#facc15",
              fontSize: "28px",
              fontWeight: "700",
            }}
          >
            📖 Qur’an Index
          </h1>
          <SearchBar search={search} setSearch={setSearch} />
          <SurahList
            surahs={filteredSurahs}
            onSelect={selectSurah}
            selectedNumber={selectedNumber}
          />
          <NightModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>

        {/* Surah Details Column */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <SurahDetails surahData={selectedSurah} />
        </div>
      </div>
    </div>
  );
}