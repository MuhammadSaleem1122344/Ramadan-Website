import { useState, useEffect } from "react";
import axios from "axios";

function QuranSection() {
  const [surahs, setSurahs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedSurah, setSelectedSurah] = useState(null);

  useEffect(() => {
    // fetch list of surahs
    axios
      .get("https://api.alquran.cloud/v1/surah")
      .then((res) => setSurahs(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredSurahs = surahs.filter((s) =>
    s.englishName.toLowerCase().includes(search.toLowerCase())
  );

  const getSurahDetails = (number) => {
    axios
      .get(`https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.asad`)
      .then((res) => setSelectedSurah(res.data.data))
      .catch((err) => console.error(err));
  };

  return (
    <div style={styles.section}>
      <h2 style={styles.title}>📖 Qur’an Pak</h2>

      <input
        type="text"
        placeholder="Search Surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <div style={styles.grid}>
        {filteredSurahs.map((surah) => (
          <div
            key={surah.number}
            style={styles.card}
            onClick={() => getSurahDetails(surah.number)}
          >
            <h3 style={styles.surahName}>
              {surah.number}. {surah.englishName}
            </h3>
          </div>
        ))}
      </div>

      {selectedSurah && (
        <div style={styles.surahDetails}>
          <h3 style={styles.surahTitle}>
            {selectedSurah[0].englishName} ({selectedSurah[0].name})
          </h3>

          {selectedSurah[0].ayahs.map((ayah) => (
            <p key={ayah.number} style={styles.arabicText}>
              {ayah.text}
            </p>
          ))}

          <h3 style={{ marginTop: "20px" }}>Translation (English)</h3>
          {selectedSurah[1].ayahs.map((ayah) => (
            <p key={ayah.number} style={styles.translation}>
              {ayah.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default QuranSection;