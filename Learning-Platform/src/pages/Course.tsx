import { useState } from "react";
import { courses, userProgress } from "../data/DummyData";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [myCourses, setMyCourses] = useState(userProgress.myCourses);
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false);

  // Filter courses by search + enrolled toggle
  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesEnrolled = showEnrolledOnly ? myCourses.includes(c.id) : true;
    return matchesSearch && matchesEnrolled;
  });

  // Toggle enrollment
  const handleEnroll = (courseId) => {
    if (!myCourses.includes(courseId)) {
      setMyCourses(prev => [...prev, courseId]);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "'Inter', sans-serif", backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>📚 Courses</h1>

      {/* ===== TOGGLE FILTER ===== */}
      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={() => setShowEnrolledOnly(false)}
          style={{
            padding: "0.5rem 1rem",
            marginRight: "0.5rem",
            borderRadius: "6px",
            border: "none",
            background: showEnrolledOnly ? "#e5e7eb" : "#4f46e5",
            color: showEnrolledOnly ? "#374151" : "#fff",
            cursor: "pointer"
          }}
        >
          All Courses
        </button>
        <button
          onClick={() => setShowEnrolledOnly(true)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "6px",
            border: "none",
            background: showEnrolledOnly ? "#4f46e5" : "#e5e7eb",
            color: showEnrolledOnly ? "#fff" : "#374151",
            cursor: "pointer"
          }}
        >
          My Enrolled
        </button>
      </div>

      {/* ===== SEARCH BAR ===== */}
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: "2rem",
          padding: "0.75rem 1rem",
          width: "100%",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          fontSize: "1rem",
          outline: "none",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
        }}
      />

      {/* ===== COURSES GRID ===== */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "1.5rem"
      }}>
        {filteredCourses.map(course => (
          <div
            key={course.id}
            style={{
              background: "#fff",
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow: myCourses.includes(course.id)
                ? "0 0 10px 3px #4f46e5"
                : "0 4px 10px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onClick={() => setSelectedCourse(course)}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src={course.image}
              alt={course.title}
              style={{ width: "100%", height: "140px", objectFit: "cover" }}
            />
            <div style={{ padding: "1rem" }}>
              <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>{course.title}</h3>
              <p style={{ color: "#6b7280", fontSize: "0.9rem" }}>{course.instructor}</p>
              {myCourses.includes(course.id) && (
                <span style={{
                  display: "inline-block",
                  marginTop: "0.5rem",
                  padding: "2px 8px",
                  fontSize: "0.75rem",
                  background: "#4f46e5",
                  color: "#fff",
                  borderRadius: "12px"
                }}>
                  Enrolled
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ===== SELECTED COURSE DETAIL ===== */}
      {selectedCourse && (
        <div style={{
          marginTop: "3rem",
          background: "#fff",
          padding: "2rem",
          borderRadius: "14px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ marginBottom: "1rem" }}>📖 {selectedCourse.title}</h2>
          <img
            src={selectedCourse.image}
            alt={selectedCourse.title}
            style={{ width: "100%", maxHeight: "250px", objectFit: "cover", borderRadius: "10px", marginBottom: "1rem" }}
          />
          <p style={{ marginBottom: "1rem" }}>{selectedCourse.description}</p>

          <h3>Syllabus:</h3>
          <ul style={{ marginBottom: "1rem" }}>
            {selectedCourse.syllabus.map((item, i) => (
              <li key={i} style={{ padding: "4px 0" }}>• {item}</li>
            ))}
          </ul>

          <h3>Instructor:</h3>
          <p style={{ marginBottom: "1rem", fontWeight: "500" }}>{selectedCourse.instructor}</p>

          <h3>Reviews:</h3>
          <ul>
            {selectedCourse.reviews.map((rev, i) => (
              <li key={i} style={{ padding: "2px 0", color: "#374151" }}>• {rev}</li>
            ))}
          </ul>

          {/* ===== ENROLL BUTTON ===== */}
          <button
            onClick={() => handleEnroll(selectedCourse.id)}
            style={{
              marginTop: "1rem",
              padding: "10px 20px",
              background: myCourses.includes(selectedCourse.id) ? "#10b981" : "#4f46e5",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "background 0.3s"
            }}
            onMouseEnter={e => e.currentTarget.style.background = myCourses.includes(selectedCourse.id) ? "#059669" : "#4338ca"}
            onMouseLeave={e => e.currentTarget.style.background = myCourses.includes(selectedCourse.id) ? "#10b981" : "#4f46e5"}
          >
            {myCourses.includes(selectedCourse.id) ? "Enrolled" : "Enroll Now"}
          </button>
        </div>
      )}
    </div>
  );
}
