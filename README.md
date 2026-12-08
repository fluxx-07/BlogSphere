# BlogSphere

A full-stack blogging platform built with the MERN stack, featuring JWT-based authentication, blog management, and AI-powered writing assistance using Google Gemini.

**Live Demo:** [BlogSphere](https://blog-sphere-azure.vercel.app/)

**Backend API:** [Render](https://blogsphere-backend-ckn4.onrender.com)

---

## Features

- **User Authentication:** Secure registration and login using JWT and password hashing with bcrypt.
- **Blog Management:** Create, read, update, and delete blog posts.
- **Authorization:** Users can modify and delete only their own blog posts.
- **Pagination:** Retrieve blogs in manageable pages.
- **AI Writing Assistant:** Improve blog content using Google Gemini.
- **Protected Routes:** Restrict access to authenticated users.
- **Responsive Interface:** Minimal and accessible React-based frontend.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| AI Integration | Google Gemini API, `@google/genai` |
| Deployment | Vercel (Frontend), Render (Backend) |


## Getting Started

Follow these steps to run BlogSphere locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB Atlas account or a running MongoDB instance
- Google Gemini API key

Use the exact variable names expected by the backend configuration.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/blogs` | Retrieve blogs |
| GET | `/blogs/:id` | Retrieve a specific blog |
| POST | `/blogs` | Create a blog |
| PUT | `/blogs/:id` | Update a blog |
| DELETE | `/blogs/:id` | Delete a blog |
| POST | `/ai/improve` | Improve blog content using Gemini |

Authentication routes are also available for user registration and login.

**Note:** Blog creation, modification, deletion, and AI improvement require authentication.

## Deployment

The application is deployed using separate hosting services:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

The production frontend communicates with the deployed backend through its REST API.

## Future Improvements

- Automatic logout when JWT tokens expire.
- Rich text editing for blog content.
- Blog search and filtering.
- User profile management.
- Automated backend testing.
---

If you find this project useful or interesting, consider giving the repository a star!
