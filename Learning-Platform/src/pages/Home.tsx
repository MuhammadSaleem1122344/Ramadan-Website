import CourseCard from "../components/CourseCard";
import TestimonialCard from "../components/TestmonialCard";
import { courses } from "../data/DummyData";
import { testimonials } from "../data/DummyData"; // Ensure this file exists

export default function Home() {
  return (
    <div style={{ padding: "3rem", backgroundColor: "#f8fafc" }}>

      {/* HERO SECTION */}
      <section
        style={{
          textAlign: "center",
          padding: "3rem 1rem",
          background: "linear-gradient(135deg, #2563eb, #1e40af)",
          color: "#fff",
          borderRadius: "16px",
          marginBottom: "3rem",
        }}
      >
        <h1 style={{ fontSize: "2.8rem", marginBottom: "1rem" }}>
          Learn Skills. Build Future.
        </h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
          Upgrade your skills with industry-level courses designed for modern developers.
        </p>
      </section>

      {/* FEATURED COURSES */}
      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>
          ⭐ Featured Courses
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>
          💬 What Our Students Say
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </section>

    </div>
  );
}
