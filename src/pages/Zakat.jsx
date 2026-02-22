import { useState } from "react";
import { motion } from "framer-motion";

// ===== Utility =====
const GOLD_RATE = 220;
const NISAB_GRAMS = 87.48;

function calculateNetZakat({ cash, goldGrams, liabilities }) {
  const goldValue = goldGrams * GOLD_RATE;
  const totalAssets = cash + goldValue;
  const netWealth = totalAssets - liabilities;
  const nisabValue = NISAB_GRAMS * GOLD_RATE;

  if (netWealth < nisabValue) {
    return { zakat: 0, netWealth, eligible: false };
  }

  return {
    zakat: (netWealth * 0.025).toFixed(2),
    netWealth,
    eligible: true,
  };
}

function Zakat() {
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [liabilities, setLiabilities] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    const cashNum = parseFloat(cash) || 0;
    const goldNum = parseFloat(gold) || 0;
    const liabilitiesNum = parseFloat(liabilities) || 0;

    if (cashNum <= 0 && goldNum <= 0) {
      setError("Enter at least cash or gold amount");
      setResult(null);
      return;
    }

    setError("");
    setResult(
      calculateNetZakat({
        cash: cashNum,
        goldGrams: goldNum,
        liabilities: liabilitiesNum,
      })
    );
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.overlay}></div>

      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          style={styles.heading}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          🌙 Zakat Calculator
        </motion.h1>

        <div style={styles.inputGroup}>
          <input
            type="number"
            placeholder="Cash Amount"
            value={cash}
            onChange={(e) => setCash(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Gold (grams)"
            value={gold}
            onChange={(e) => setGold(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Liabilities / Debts"
            value={liabilities}
            onChange={(e) => setLiabilities(e.target.value)}
            style={styles.input}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.07, boxShadow: "0 0 25px #ffd700" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCalculate}
          style={styles.button}
        >
          Calculate Zakat
        </motion.button>

        {error && <p style={styles.error}>{error}</p>}

        {result && (
          <motion.div
            style={styles.result}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p style={styles.net}>Net Wealth: ${result.netWealth}</p>

            {result.eligible ? (
              <h3 style={styles.zakat}>
                Zakat Due (2.5%): ${result.zakat}
              </h3>
            ) : (
              <h3 style={styles.notEligible}>
                Below Nisab (Not Eligible)
              </h3>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default Zakat;

// ===== Ultra Premium Styles =====
const styles = {
  wrapper: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1591608512758-38f7b4f7e43c')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    fontFamily: "'Poppins', sans-serif",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,60,40,0.85))",
  },

  card: {
    position: "relative",
    zIndex: 2,
    width: "90%",
    maxWidth: "450px",
    padding: "50px",
    borderRadius: "30px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(30px)",
    boxShadow:
      "0 30px 80px rgba(0,0,0,0.6), inset 0 0 40px rgba(255,255,255,0.05)",
    color: "white",
    textAlign: "center",
  },

  heading: {
    fontSize: "30px",
    marginBottom: "30px",
    letterSpacing: "1px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    padding: "15px",
    borderRadius: "15px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    outline: "none",
    fontSize: "15px",
  },

  button: {
    marginTop: "25px",
    padding: "15px",
    borderRadius: "20px",
    border: "none",
    background: "linear-gradient(45deg,#ffd700,#ffb703)",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "17px",
    color: "#111",
    transition: "0.3s",
  },

  result: {
    marginTop: "30px",
    padding: "20px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.06)",
  },

  net: {
    marginBottom: "12px",
    fontSize: "16px",
  },

  zakat: {
    color: "#ffd700",
    fontSize: "20px",
  },

  notEligible: {
    color: "#ff6b6b",
    fontSize: "18px",
  },

  error: {
    color: "#ff6b6b",
    marginTop: "15px",
  },
};