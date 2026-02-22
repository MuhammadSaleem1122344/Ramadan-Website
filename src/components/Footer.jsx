import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer style={styles.footer}>
      {/* Animated Background Stars */}
      <div style={styles.stars}></div>

      {/* Main Footer Content */}
      <motion.div
        style={styles.container}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Column 1 - Brand */}
        <div style={styles.column}>
          <h2 style={styles.logo}>🌙 Ramadan Daily Life</h2>
          <p style={styles.text}>
            Your spiritual companion for Ramadan. Stay updated with prayer times, duas, and reminders.
          </p>

          <div style={styles.socials}>
            <motion.a whileHover={{ scale: 1.3, boxShadow: "0 0 15px #3b5998" }} href="#" style={{ ...styles.icon, background: "#3b5998" }}>
              <FaFacebookF />
            </motion.a>
            <motion.a whileHover={{ scale: 1.3, boxShadow: "0 0 15px #1da1f2" }} href="#" style={{ ...styles.icon, background: "#1da1f2" }}>
              <FaTwitter />
            </motion.a>
            <motion.a whileHover={{ scale: 1.3, boxShadow: "0 0 15px #e1306c" }} href="#" style={{ ...styles.icon, background: "#e1306c" }}>
              <FaInstagram />
            </motion.a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Quick Links</h4>
          <ul style={styles.list}>
            <li>Home</li>
            <li>Prayer Times</li>
            <li>Zakat Calculator</li>
            <li>Duas</li>
            <li>Islamic Articles</li>
          </ul>
        </div>

        {/* Column 3 - Newsletter */}
        <div style={styles.column}>
          <h4 style={styles.heading}>Subscribe</h4>
          <p style={styles.text}>
            Get Ramadan updates & daily duas directly in your inbox.
          </p>

          <div style={styles.inputBox}>
            <FaEnvelope style={{ marginRight: "8px", opacity: 0.6 }} />
            <input
              type="email"
              placeholder="Enter your email"
              style={styles.input}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 10px #facc15" }}
            style={styles.button}
          >
            Subscribe
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom */}
      <div style={styles.bottom}>
        © 2026 Ramadan Daily Life. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;

/* ================= STYLES ================= */
const styles = {
  footer: {
    position: "relative",
    background: "linear-gradient(135deg, #0f172a, #203a43, #2c5364)",
    color: "white",
    padding: "70px 8% 30px 8%",
    overflow: "hidden",
    fontFamily: "'Poppins', sans-serif",
  },

  stars: {
    position: "absolute",
    inset: 0,
    background: `url('https://i.ibb.co/jfGnJwK/stars.png') repeat`,
    opacity: 0.2,
    zIndex: 1,
    animation: "moveStars 60s linear infinite",
  },

  "@keyframes moveStars": {
    "0%": { backgroundPosition: "0 0" },
    "100%": { backgroundPosition: "10000px 0" },
  },

  container: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "40px",
  },

  column: {
    display: "flex",
    flexDirection: "column",
  },

  logo: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "12px",
    background: "linear-gradient(to right,#facc15,#ffffff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  heading: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#facc15",
  },

  text: {
    fontSize: "14px",
    opacity: 0.85,
    lineHeight: "1.7",
    marginBottom: "15px",
  },

  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "2",
    fontSize: "14px",
    opacity: 0.85,
    cursor: "pointer",
  },

  socials: {
    display: "flex",
    gap: "14px",
    marginTop: "10px",
  },

  icon: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    transition: "0.3s",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "12px",
  },

  input: {
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    width: "100%",
    fontSize: "14px",
  },

  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#facc15",
    color: "#000",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },

  bottom: {
    marginTop: "50px",
    textAlign: "center",
    fontSize: "12px",
    opacity: 0.7,
    borderTop: "1px solid rgba(255,255,255,0.2)",
    paddingTop: "20px",
  },
};