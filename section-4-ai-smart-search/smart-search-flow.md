# Smart Search Flow

## Simple Flow Diagram

Learner types search keyword
↓
React frontend captures input
↓
Frontend sends request to Express API
↓
Express backend receives keyword
↓
Backend checks course title, category, description, and keywords
↓
Matching courses are returned as JSON
↓
React frontend displays results to learner

## Example

Search keyword:

ai

API request:

GET /api/recommend?interest=ai

Backend checks:

- title
- category
- description
- keywords

Returned result example:

AI Smart Search

## Explanation

This flow shows how the Smart Search feature works from the user interface to the backend. The learner only sees the search box and the results, but behind the scenes, the frontend and backend communicate through an API.

The backend acts as the decision-making layer. It receives the keyword, checks the course data, and returns only the courses that match the learner’s interest.

This is a simple but useful AI-inspired feature for the LMS MVP.
