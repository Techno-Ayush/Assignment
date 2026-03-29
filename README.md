# Backend Developer Assignment

This is my assignment project.

In this project I made:
- user register and login
- jwt based auth
- role based access for user and admin
- task CRUD APIs
- simple frontend for testing
- Postman collection

## Tech Stack

- Frontend: React, JSX, CSS, Vite
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Other packages: bcryptjs, jsonwebtoken, cors

## How to run

### Backend

Go to backend folder and run:

```bash
npm install
npm run dev
```

Backend runs on:
- [http://localhost:4000](http://localhost:4000)

Backend needs a working MongoDB connection from `.env`.

Create a `.env` file in the backend folder:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRETKEY=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend

Go to frontend folder and run:

```bash
npm install
npm run dev
```

Frontend runs on:
- [http://localhost:5173](http://localhost:5173)

You can test the project in two ways:
- open the frontend and use register, login, and task features from browser
- test backend APIs separately in Postman

So recruiter can use frontend for normal flow, and can also check APIs directly from Postman.

## Main API routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/users`
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/:id`
- `PATCH /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`

## Postman

Postman collection file is inside the backend folder:

`backend/postman/Assignment-Task-API.postman_collection.json`

Import this file in Postman to test all the APIs directly.

## Scalability

Some things I kept in mind while building this:

- API is versioned (`/api/v1/`) so future changes don't break existing clients
- Auth and tasks are in separate files so adding new features is easy without touching existing code
- JWT makes the backend stateless so it can run on multiple servers behind a load balancer if needed
- MongoDB indexes on userId and status so queries stay fast as data grows
- Rate limiting is added to prevent brute force on login

For bigger scale, Redis caching can be added on task list endpoints and the whole thing can be containerized with Docker pretty easily.

## Notes

- I kept frontend simple because main focus is backend
- MongoDB must be connected for backend to work
- Admin can see all users and all tasks
- Normal user can only see own tasks
