import { useState } from "react";

export default function Testimonials() {
  // ===== Dummy Testimonials Data =====
  const [testimonials, setTestimonials] = useState([
    { name: "Ali", course: "React for Beginners", message: "This platform changed how I learn!" },
    { name: "Sara", course: "Advanced JS", message: "Amazing instructors and projects." }
  ]);

  // ===== Form States =====
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  // ===== Handle Form Submit =====
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !course || !message) return;
    const newTestimonial = { name, course, message };
    setTestimonials([newTestimonial, ...testimonials]);
    setName(""); setCourse(""); setMessage("");
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "'Inter', sans-serif", backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem", fontSize: "2rem", color: "#4f46e5" }}>💬 Student Testimonials</h1>

      {/* ===== FORM ===== */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "14px",
          maxWidth: "600px",
          margin: "0 auto 2rem auto",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ marginBottom: "1rem", color: "#374151" }}>Add Your Testimonial</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "0.75rem", marginBottom: "0.75rem", borderRadius: "8px", border: "1px solid #d1d5db" }}
          required
        />

        <input
          type="text"
          placeholder="Course Name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ width: "100%", padding: "0.75rem", marginBottom: "0.75rem", borderRadius: "8px", border: "1px solid #d1d5db" }}
          required
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          style={{ width: "100%", padding: "0.75rem", marginBottom: "0.75rem", borderRadius: "8px", border: "1px solid #d1d5db", resize: "none" }}
          required
        />

        <button type="submit" style={{
          padding: "10px 20px",
          background: "#4f46e5",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "500",
          transition: "background 0.3s"
        }}
          onMouseEnter={e => e.currentTarget.style.background = "#4338ca"}
          onMouseLeave={e => e.currentTarget.style.background = "#4f46e5"}
        >
          Submit
        </button>
      </form>

      {/* ===== TESTIMONIALS GRID ===== */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.5rem"
      }}>
        {testimonials.map((t, i) => (
          <div key={i} style={{
            background: "#fff",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            transition: "transform 0.3s"
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <p style={{ fontStyle: "italic", color: "#374151", marginBottom: "0.5rem" }}>
              "{t.message}"
            </p>
            <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "0.5rem" }}>
              Course: {t.course}
            </p>
            <h4 style={{ textAlign: "right", color: "#4f46e5" }}>- {t.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
