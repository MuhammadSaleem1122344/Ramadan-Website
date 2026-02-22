import Hero from "../components/Hero";
import TasbeehCounter from "../components/TasbeehCounter";
import PrayerTimes from "../components/PrayerTimes";
import DuaSection from "../components/DuaSection";
import RamadanCalendar from "../components/RamadanCalendar";
import ramadanImage from "../assets/images.png"; // high-quality background

function Home() {
  return (
    <div style={{ ...styles.app, backgroundImage: `url(${ramadanImage})` }}>
      {/* Overlay to darken background for readability */}
      <div style={styles.overlay}></div>

      {/* Main content with full-page glass effect */}
      <div style={styles.content}>
        <Hero />
        <PrayerTimes />
        <TasbeehCounter />
        <DuaSection />
        <RamadanCalendar />
      </div>
    </div>
  );
}

export default Home;

const styles = {
  app: {
    position: "relative",
    minHeight: "100vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    fontFamily: "'Poppins', sans-serif",
    color: "white",
    overflowX: "hidden",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.85))",
    zIndex: 1,
  },

  content: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    gap: "50px",
    padding: "40px 5%",
    minHeight: "100vh",
    backgroundColor: "rgba(255, 255, 255, 0.05)", // subtle glass effect
    backdropFilter: "blur(20px)",
    borderRadius: "30px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    transition: "all 0.3s ease-in-out",
  },

  // Responsive adjustments
  '@media screen and (max-width: 1024px)': {
    content: {
      padding: "30px 5%",
      gap: "40px",
      borderRadius: "25px",
    },
  },

  '@media screen and (max-width: 768px)': {
    content: {
      padding: "25px 4%",
      gap: "30px",
      borderRadius: "20px",
    },
  },

  '@media screen and (max-width: 480px)': {
    content: {
      padding: "20px 3%",
      gap: "25px",
      borderRadius: "15px",
    },
  },
};