import { useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const courses = [
    {
      id: 1,
      title: "Web Development Basics",
      category: "Frontend",
      description: "Learn HTML, CSS, Bootstrap, and JavaScript."
    },
    {
      id: 2,
      title: "React Fundamentals",
      category: "Frontend",
      description: "Learn components, props, state, and events."
    },
    {
      id: 3,
      title: "Express API Development",
      category: "Backend",
      description: "Build simple REST APIs using Node.js and Express."
    },
    {
      id: 4,
      title: "AI Smart Search",
      category: "AI Feature",
      description: "Understand how AI can improve search in an LMS."
    }
  ];

  function checkPasswordStrength(passwordValue) {
    const hasMinimumLength = passwordValue.length >= 8;
    const hasNumber = /\d/.test(passwordValue);

    if (passwordValue.length === 0) {
      return {
        message: "Enter a password to check its strength.",
        strength: "neutral"
      };
    }

    if (hasMinimumLength && hasNumber) {
      return {
        message: "Strong password: contains at least 8 characters and a number.",
        strength: "strong"
      };
    }

    return {
      message: "Weak password: use at least 8 characters and include a number.",
      strength: "weak"
    };
  }

  const passwordResult = checkPasswordStrength(password);

  return (
    <div className="app">
      <header className="hero">
        <h1>AI-Powered LMS React Demo</h1>
        <p>
          This React section demonstrates state, list rendering, events, and
          conditional rendering for the capstone project.
        </p>
      </header>

      <main className="container">
        <section className="card-section">
          <h2>Password Strength Checker</h2>
          <p>
            This checks if the password has at least 8 characters and contains a
            number.
          </p>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <div className={`password-message ${passwordResult.strength}`}>
            {passwordResult.message}
          </div>
        </section>

        <section className="card-section">
          <h2>Available Courses</h2>
          <p>
            This course list is rendered using the JavaScript map function in
            React.
          </p>

          <div className="course-grid">
            {courses.map((course) => (
              <div className="course-card" key={course.id}>
                <h3>{course.title}</h3>
                <span>{course.category}</span>
                <p>{course.description}</p>

                <button onClick={() => setSelectedCourse(course.title)}>
                  Select Course
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="card-section">
          <h2>Selected Course</h2>

          {selectedCourse ? (
            <p className="selected-message">
              You selected: <strong>{selectedCourse}</strong>
            </p>
          ) : (
            <p className="empty-message">
              No course selected yet. Please choose a course above.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;