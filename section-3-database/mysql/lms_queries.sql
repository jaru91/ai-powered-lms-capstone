-- AI-Powered LMS Capstone Project
-- Section 3: MySQL Basic Queries

USE ai_lms_db;

-- 1. View all users
SELECT * FROM users;

-- 2. View all instructors
SELECT * FROM instructors;

-- 3. View all courses
SELECT * FROM courses;

-- 4. View all enrollments
SELECT * FROM enrollments;

-- 5. Add a new user
INSERT INTO users (full_name, email, role)
VALUES ('David Cruz', 'david@example.com', 'student');

-- 6. Add a new instructor
INSERT INTO instructors (full_name, email, specialization)
VALUES ('Grace Wong', 'grace.wong@example.com', 'Database Systems');

-- 7. Add a new course
INSERT INTO courses (title, category, level, description, instructor_id)
VALUES (
  'MySQL for Beginners',
  'Database',
  'Beginner',
  'Learn basic SQL commands, tables, and relationships.',
  4
);

-- 8. Enroll a user in a course
INSERT INTO enrollments (user_id, course_id, progress, status)
VALUES (4, 6, 0, 'In Progress');

-- 9. Update learner progress
UPDATE enrollments
SET progress = 50
WHERE user_id = 4 AND course_id = 6;

-- 10. Mark a course as completed
UPDATE enrollments
SET progress = 100, status = 'Completed'
WHERE user_id = 4 AND course_id = 6;

-- 11. Delete an enrollment record
DELETE FROM enrollments
WHERE enrollment_id = 4;

-- 12. Search courses by category
SELECT *
FROM courses
WHERE category = 'Frontend';

-- 13. Search courses using keyword
SELECT *
FROM courses
WHERE title LIKE '%AI%'
   OR description LIKE '%AI%';

-- 14. Show users with their enrolled courses
SELECT
  users.full_name AS student_name,
  courses.title AS course_title,
  enrollments.progress,
  enrollments.status
FROM enrollments
JOIN users ON enrollments.user_id = users.user_id
JOIN courses ON enrollments.course_id = courses.course_id;

-- 15. Show courses with instructor names
SELECT
  courses.title AS course_title,
  courses.category,
  courses.level,
  instructors.full_name AS instructor_name,
  instructors.specialization
FROM courses
JOIN instructors ON courses.instructor_id = instructors.instructor_id;

-- 16. Show completed courses only
SELECT
  users.full_name AS student_name,
  courses.title AS course_title,
  enrollments.status
FROM enrollments
JOIN users ON enrollments.user_id = users.user_id
JOIN courses ON enrollments.course_id = courses.course_id
WHERE enrollments.status = 'Completed';