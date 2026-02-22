import { useState } from "react";

function DuaSection() {
  const [search, setSearch] = useState("");

  const duas = [
    "اللهم إني أسألك العفو والعافية في الدنيا والآخرة",
    "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار",
    "اللهم اجعلني من الذين يستمعون القول فيتبعون أحسنه",
    "اللهم اجعلني لك شاكراً لك ذاكراً لك راجياً لك مخبتاً لك",
    "اللهم ارزقنا حبك وحب من ينفعنا حبه عندك",
    "اللهم صل وسلم وبارك على نبينا محمد",
    "اللهم اجعلنا من عبادك الصالحين",
    "اللهم اجعلنا ممن يستجيبون لدعائك",
    "اللهم اجعلنا من الذاكرين لك كثيراً",
  ];

  const filteredDuas = duas.filter((d) =>
    d.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>📿 Daily Duas</h2>

      <input
        type="text"
        placeholder="Search Dua..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <div style={styles.cards}>
        {filteredDuas.length > 0 ? (
          filteredDuas.map((dua, index) => (
            <div key={index} style={styles.card}>
              <p style={styles.duaText}>{dua}</p>
            </div>
          ))
        ) : (
          <p style={styles.noResult}>No Dua found 😔</p>
        )}
      </div>
    </section>
  );
}

export default DuaSection;

const styles = {
  section: {
    padding: "60px 10%",
    textAlign: "center",
    background: "linear-gradient(135deg, #0f172a, #0f766e)",
    color: "white",
    minHeight: "100vh",
  },
  title: {
    fontSize: "32px",
    marginBottom: "30px",
    fontWeight: "700",
    background: "linear-gradient(to right, #facc15, #ffffff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  input: {
    padding: "12px 20px",
    borderRadius: "30px",
    border: "none",
    width: "100%",
    maxWidth: "350px",
    marginBottom: "40px",
    outline: "none",
    fontSize: "16px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    transition: "0.3s",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(15px)",
    padding: "25px",
    borderRadius: "20px",
    minHeight: "100px",
    maxHeight: "auto",
    overflowWrap: "break-word",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    transition: "0.3s",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  duaText: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "white",
    wordBreak: "break-word",
  },
  noResult: {
    fontSize: "16px",
    color: "#facc15",
    marginTop: "20px",
  },

  // Responsive adjustments
  '@media screen and (max-width: 1024px)': {
    section: {
      padding: "50px 8%",
    },
    title: {
      fontSize: "28px",
    },
    input: {
      maxWidth: "300px",
    },
  },
  '@media screen and (max-width: 768px)': {
    section: {
      padding: "40px 5%",
    },
    title: {
      fontSize: "26px",
    },
    input: {
      maxWidth: "100%",
    },
  },
  '@media screen and (max-width: 480px)': {
    section: {
      padding: "30px 3%",
    },
    title: {
      fontSize: "22px",
    },
    cards: {
      gap: "15px",
    },
    card: {
      padding: "20px",
    },
  },
};