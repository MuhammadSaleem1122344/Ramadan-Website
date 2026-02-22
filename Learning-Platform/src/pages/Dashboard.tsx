import { userProgress, courses } from "../data/DummyData";

export default function Dashboard() {
  const myCourses = courses.filter(c => userProgress.myCourses.includes(c.id));
  const progressPercent = Math.round((myCourses.length / courses.length) * 100);

  return (
    <div style={{ padding: "2rem", fontFamily: "'Inter', sans-serif", backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>📊 My Dashboard</h1>

      {/* ===== STATS CARDS ===== */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "1rem",
        marginBottom: "2rem"
      }}>
        <div style={{
          background: "#fff", padding: "1.5rem", borderRadius: "12px",
          textAlign: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}>
          <h3 style={{ color: "#555", marginBottom: "0.5rem" }}>Total Courses</h3>
          <p style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#4f46e5" }}>{courses.length}</p>
        </div>
        <div style={{
          background: "#fff", padding: "1.5rem", borderRadius: "12px",
          textAlign: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}>
          <h3 style={{ color: "#555", marginBottom: "0.5rem" }}>Enrolled</h3>
          <p style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#4f46e5" }}>{myCourses.length}</p>
        </div>
        <div style={{
          background: "#fff", padding: "1.5rem", borderRadius: "12px",
          textAlign: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}>
          <h3 style={{ color: "#555", marginBottom: "0.5rem" }}>Progress</h3>
          <p style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#4f46e5" }}>{progressPercent}%</p>
        </div>
      </div>

      {/* ===== PROGRESS BAR ===== */}
      <section style={{
        background: "#fff", padding: "1.5rem", borderRadius: "12px",
        marginBottom: "2rem", boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
      }}>
        <h2 style={{ marginBottom: "0.5rem" }}>Progress Tracker</h2>
        <div style={{
          height: "12px",
          background: "#e5e7eb",
          borderRadius: "6px",
          overflow: "hidden",
          marginBottom: "0.5rem"
        }}>
          <div style={{
            height: "100%",
            width: `${progressPercent}%`,
            background: "linear-gradient(90deg, #6366f1, #4f46e5)"
          }} />
        </div>
        <p>{myCourses.length} of {courses.length} courses completed</p>
      </section>

      {/* ===== MY COURSES ===== */}
      <section style={{ marginBottom: "2rem" }}>
        <h2 style={{ marginBottom: "1rem" }}>My Courses</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1.5rem"
        }}>
          {myCourses.map(course => (
            <div key={course.id} style={{
              background: "#fff", borderRadius: "14px", overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              transition: "transform 0.3s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"
            }>
              <img src={course.image} alt={course.title} style={{ width: "100%", height: "140px", objectFit: "cover" }} />
              <div style={{ padding: "1rem" }}>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>{course.title}</h3>
                <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>{course.instructor}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ACHIEVEMENTS ===== */}
      <section>
        <h2 style={{ marginBottom: "1rem" }}>🏆 Achievements</h2>
        <ul style={{
          background: "#fff",
          padding: "1.5rem",
          borderRadius: "12px",
          listStyle: "none",
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}>
          {userProgress.achievements.map((a, i) => (
            <li key={i} style={{ padding: "0.5rem 0", fontWeight: 500 }}>✅ {a}</li>
          ))}
        </ul>
      </section>

    </div>
  );
}
