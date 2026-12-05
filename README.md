# BlogSphere

A backend-focused blog application built using Node.js, Express.js and MongoDB. BlogSphere provides RESTful APIs for blog management, user authentication and authorization.

## Live Deployment

**Backend URL:** https://blogsphere-backend-ckn4.onrender.com

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Render (Deployment)

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected routes using authentication middleware
- Ownership-based authorization for blog operations
- Create, read, update and delete blogs
- Pagination and author-based filtering
- Input validation and centralized error handling
- MongoDB Atlas integration

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive JWT |

### Blogs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get a blog by ID |
| POST | `/blogs` | Create a blog |
| PUT | `/blogs/:id` | Update a blog |
| DELETE | `/blogs/:id` | Delete a blog |

Protected blog operations require a valid JWT Bearer token.

### Query Parameters

The GET `/blogs` endpoint supports:

- `page` — page number
- `limit` — number of blogs per page
- `author` — filter blogs by author

Example:

`GET /blogs?page=1&limit=10&author=Piyush`

## Local Setup

1. Clone the repository.
2. Navigate to the Backend directory.
3. Install dependencies using `npm install`.
4. Create a `.env` file with the required environment variables.
5. Start the development server using `npm run dev`.

### Environment Variables

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_SECRET=your_generated_secret
```

## Deployment

The backend is deployed on Render and uses MongoDB Atlas as its cloud database.

## Future Improvements

- Frontend integration
- AI-powered writing assistant
- Automated testing
- CI/CD pipeline
