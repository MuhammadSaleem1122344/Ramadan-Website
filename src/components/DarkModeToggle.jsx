import { useState, useEffect } from "react";

function DarkModeToggle() {
  // Get saved mode from localStorage or default to false
  const [dark, setDark] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  return (
    <div
      onClick={() => setDark(!dark)}
      style={{
        cursor: "pointer",
        width: "60px",
        height: "30px",
        borderRadius: "15px",
        background: dark ? "#facc15" : "#334155",
        display: "flex",
        alignItems: "center",
        padding: "3px",
        transition: "background 0.4s",
      }}
    >
      <div
        style={{
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          background: dark ? "#1e293b" : "#facc15",
          transform: dark ? "translateX(30px)" : "translateX(0px)",
          transition: "0.4s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
        }}
      >
        {dark ? "🌙" : "☀️"}
      </div>
    </div>
  );
}

export default DarkModeToggle;