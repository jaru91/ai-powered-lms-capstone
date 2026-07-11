import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }

        return response.json();
      })
      .then((result) => {
        setCourses(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setApiError("Unable to load courses from the backend API.");
        setLoading(false);
      });
  }, []);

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
        <h1>AI-Powered LMS Full-Stack Demo</h1>
        <p>
          This React frontend now connects to the Express backend API and loads
          course data dynamically.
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
          <h2>Courses from Backend API</h2>
          <p>
            These courses are loaded from Express using the endpoint:
            <br />
            <code>GET http://localhost:5000/api/courses</code>
          </p>

          {loading && <p className="empty-message">Loading courses...</p>}

          {apiError && <p className="error-message">{apiError}</p>}

          {!loading && !apiError && (
            <div className="course-grid">
              {courses.map((course) => (
                <div className="course-card" key={course.id}>
                  <h3>{course.title}</h3>
                  <span>{course.category}</span>
                  <p>{course.description}</p>
                  <p>
                    <strong>Level:</strong> {course.level}
                  </p>

                  <button onClick={() => setSelectedCourse(course.title)}>
                    Select Course
                  </button>
                </div>
              ))}
            </div>
          )}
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