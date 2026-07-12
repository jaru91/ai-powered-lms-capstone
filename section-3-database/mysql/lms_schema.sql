-- AI-Powered LMS Capstone Project
-- Section 3: MySQL Database Schema

DROP DATABASE IF EXISTS ai_lms_db;
CREATE DATABASE ai_lms_db;

USE ai_lms_db;

-- Users table stores learner information
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  role VARCHAR(50) DEFAULT 'student',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Instructors table stores teacher/instructor information
CREATE TABLE instructors (
  instructor_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  specialization VARCHAR(100)
);

-- Courses table stores course information
CREATE TABLE courses (
  course_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(100),
  level VARCHAR(50),
  description TEXT,
  instructor_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (instructor_id) REFERENCES instructors(instructor_id)
);

-- Enrollments table connects users and courses
CREATE TABLE enrollments (
  enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  progress INT DEFAULT 0,
  status VARCHAR(50) DEFAULT 'In Progress',
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

-- Insert sample users
INSERT INTO users (full_name, email, role)
VALUES
('Jay-Ar Bote', 'jayar@example.com', 'student'),
('Maria Santos', 'maria@example.com', 'student'),
('John Lee', 'john@example.com', 'student');

-- Insert sample instructors
INSERT INTO instructors (full_name, email, specialization)
VALUES
('Ana Reyes', 'ana.reyes@example.com', 'Frontend Development'),
('Michael Tan', 'michael.tan@example.com', 'Backend Development'),
('Sarah Lim', 'sarah.lim@example.com', 'Artificial Intelligence');

-- Insert sample courses
INSERT INTO courses (title, category, level, description, instructor_id)
VALUES
(
  'Web Development Basics',
  'Frontend',
  'Beginner',
  'Learn HTML, CSS, Bootstrap, and JavaScript for building responsive websites.',
  1
),
(
  'React Fundamentals',
  'Frontend',
  'Beginner to Intermediate',
  'Learn components, props, state, events, and conditional rendering in React.',
  1
),
(
  'Express API Development',
  'Backend',
  'Intermediate',
  'Build REST APIs using Node.js and Express.',
  2
),
(
  'Database Fundamentals',
  'Database',
  'Beginner',
  'Learn how relational databases store and manage LMS data.',
  2
),
(
  'AI Smart Search',
  'AI Feature',
  'Intermediate',
  'Understand how AI concepts can improve search and recommendations in an LMS.',
  3
);

-- Insert sample enrollments
INSERT INTO enrollments (user_id, course_id, progress, status)
VALUES
(1, 1, 80, 'In Progress'),
(1, 2, 40, 'In Progress'),
(2, 1, 100, 'Completed'),
(3, 5, 20, 'In Progress');