import { useParams } from "react-router-dom";
import { courses } from "../data/DummyData";

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return <p>Course not found</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>{course.title}</h1>
      <img src={course.image} alt={course.title} style={{ width: "300px" }} />
      <h2>Syllabus</h2>
      <ul>{course.syllabus.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h3>Instructor: {course.instructor}</h3>
      <h3>Reviews:</h3>
      <ul>{course.reviews.map((r, i) => <li key={i}>{r}</li>)}</ul>
      <button style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>Enroll Now</button>
    </div>
  );
}
