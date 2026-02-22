// ===== COURSE TITLES & MODULES =====
const courseTitles = [
  "AI for Beginners",
  "Machine Learning Basics",
  "Deep Learning Fundamentals",
  "Cyber Security Essentials",
  "Ethical Hacking 101",
  "Full Stack Web Development",
  "Frontend Development with React",
  "Backend Development with Node.js",
  "Data Science with Python",
  "Cloud Computing Basics",
];

const courseModules = {
  "AI for Beginners": ["Introduction to AI", "AI Algorithms", "AI Applications", "Projects"],
  "Machine Learning Basics": ["ML Concepts", "Supervised Learning", "Unsupervised Learning", "Mini Project"],
  "Deep Learning Fundamentals": ["Neural Networks", "CNN", "RNN", "TensorFlow Basics"],
  "Cyber Security Essentials": ["Security Fundamentals", "Network Security", "Cryptography Basics", "Lab Exercises"],
  "Ethical Hacking 101": ["Reconnaissance", "Vulnerability Analysis", "Penetration Testing", "CTF Challenges"],
  "Full Stack Web Development": ["HTML & CSS", "JavaScript", "React", "Node.js & Express"],
  "Frontend Development with React": ["JSX", "Components", "State & Props", "Routing & Hooks"],
  "Backend Development with Node.js": ["Node.js Basics", "Express", "APIs", "Database Integration"],
  "Data Science with Python": ["Python Basics", "Pandas & Numpy", "Data Visualization", "ML Models"],
  "Cloud Computing Basics": ["Cloud Fundamentals", "AWS Services", "Deployment", "Projects"],
};

// ===== 100 COURSES =====
export const courses = Array.from({ length: 100 }, (_, i) => {
  const title = courseTitles[i % courseTitles.length];
  return {
    id: i + 1,
    title: `${title} - Module ${Math.floor(i / courseTitles.length) + 1}`,
    description: `Learn ${title} with practical projects and hands-on exercises. Enhance your skills and advance your career.`,
    image: "", // Image removed as requested
    syllabus: courseModules[title] || ["Module 1", "Module 2", "Module 3", "Project"],
    instructor: i % 2 === 0 ? "John Doe" : "Jane Smith",
    reviews: [
      "Excellent course!",
      "Very easy to understand.",
      "Highly recommended!"
    ],
  };
});

// ===================== TESTIMONIALS =====================
export const testimonials = [
  { 
    name: "Alice Johnson",
    feedback: "This platform transformed my career! The courses are top-notch and the instructors are very knowledgeable.",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    name: "Bob Smith",
    feedback: "I loved the hands-on projects and real-world examples. It made learning so much easier and fun!",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    name: "Cathy Brown",
    feedback: "The course modules are well-structured and easy to follow. Highly recommended!",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
  },
];

// ===================== USER PROGRESS =====================
export const userProgress = {
  myCourses: [1, 5, 12, 25, 40, 50, 60],
  achievements: [
    "AI Basics Completed",
    "Cyber Security Beginner Badge",
    "Full Stack Starter Certificate",
  ],
};
