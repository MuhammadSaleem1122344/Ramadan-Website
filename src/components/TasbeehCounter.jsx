import { useState, useEffect } from "react";
import tasbeehBg from "../assets/images2.png"; // full-page high-quality image

function TasbeehCounter() {
  const [count, setCount] = useState(() => {
    return localStorage.getItem("tasbeehCount")
      ? parseInt(localStorage.getItem("tasbeehCount"))
      : 0;
  });

  const target = 100;

  useEffect(() => {
    localStorage.setItem("tasbeehCount", count);
  }, [count]);

  const handleCount = () => {
    setCount((prev) => prev + 1);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const handleReset = () => setCount(0);

  return (
    <div style={{ ...styles.container, backgroundImage: `url(${tasbeehBg})` }}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h2 style={styles.title}>✨ Digital Tasbeeh</h2>

        <div style={styles.progressCircle}>
          <h1 style={styles.countNumber}>{count}</h1>
        </div>

        <p style={styles.targetText}>Target: {target}</p>

        <div style={styles.buttons}>
          <button style={styles.countBtn} onClick={handleCount}>
            + Count
          </button>
          <button style={styles.resetBtn} onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default TasbeehCounter;

const styles = {
  container: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100vw",
    padding: "20px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    fontFamily: "'Poppins', sans-serif",
    color: "white",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.5)", // dark overlay for readability
    zIndex: 1,
  },
  card: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.07)",
    backdropFilter: "blur(20px)",
    borderRadius: "25px",
    padding: "40px 30px",
    textAlign: "center",
    width: "90%",
    maxWidth: "420px",
    boxShadow: "0 15px 50px rgba(0,0,0,0.5)",
    zIndex: 2,
  },
  title: { 
    marginBottom: "25px", 
    fontSize: "26px", 
    letterSpacing: "1.5px" 
  },
  progressCircle: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "25px auto",
    height: "200px",
    width: "200px",
  },
  countNumber: {
    position: "absolute",
    fontSize: "42px",
    fontWeight: "bold",
    zIndex: 2,
  },
  targetText: { marginTop: "20px", opacity: 0.85, fontSize: "16px" },
  buttons: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
  },
  countBtn: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    backgroundColor: "#27ae60",
    color: "white",
    transition: "0.3s",
  },
  resetBtn: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    backgroundColor: "#c0392b",
    color: "white",
    transition: "0.3s",
  },
};