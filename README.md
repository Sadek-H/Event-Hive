# EventHive – Event Management & Booking System

## Project Overview

EventHive is an event management and ticket booking backend application built with Node.js, Express.js, TypeScript, and PostgreSQL.

The application allows users to register, log in, create and manage events, browse available events, book tickets, view their bookings, and cancel bookings.

It provides role-based access control for attendees and organizers to ensure secure event management.

## Live Deployment

**Live Backend URL:** https://event-hive-silk.vercel.app/

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg (node-postgres)
- JSON Web Token (JWT)
- bcrypt
- dotenv

## Features

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization (Attendee and Organizer).
- Create, view, update, and delete events.
- Book tickets for events.
- View personal booking history.
- Cancel bookings.
- Automatic seat availability updates after booking cancellation.
- Centralized error handling.
- PostgreSQL relational database with constraints.

## Project Structure

```text
EventHive/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── event/
│   │   └── booking/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── vercel.json
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sadek-H/Event-Hive.git
```

### 2. Navigate to the project directory

```bash
cd Event-Hive
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
DB_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
```

### 5. Run the development server

```bash
npm run dev
```

### 6. Build the project

```bash
npm run build
```

### 7. Run the production build locally

```bash
npm start
```

## Environment Variables

Create a `.env.example` file in the root directory:

```env
PORT=5000
DB_URL=your_database_url
JWT_SECRET=your_jwt_secret
```

| Variable | Description |
|---|---|
| PORT | Server port |
| DB_URL | PostgreSQL database connection string |
| JWT_SECRET | Secret key used for JWT authentication |

**Note:** Never commit your actual `.env` file or database credentials to GitHub.

## API Documentation

Base URL:

```text
/api/v1
```

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/signup` | Register a new user | Public |
| POST | `/auth/login` | Login and receive JWT | Public |

### Event APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/events` | Create a new event | Organizer |
| GET | `/events` | Get all events | Public |
| GET | `/events/:id` | Get event details | Public |
| PATCH | `/events/:id` | Update an event | Event Owner |
| DELETE | `/events/:id` | Delete an event | Event Owner |

### Booking APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/bookings` | Book tickets for an event | Authenticated User |
| GET | `/bookings` | Get the logged-in user's bookings | Authenticated User |
| PATCH | `/bookings/:id/cancel` | Cancel a booking | Booking Owner |

*Verify the booking cancellation path and HTTP method against your actual `booking.route.ts` before submission.*

## Authentication

Protected endpoints require a JWT token in the request header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Request Body Examples

### User Signup

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "attendee"
}
```

### User Login

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Event

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "A technical event about TypeScript.",
  "category": "Technology",
  "date": "2027-01-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500
}
```

### Book Tickets

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## Database

EventHive uses PostgreSQL as its relational database.

Main database tables:

- `users`
- `events`
- `bookings`

The database uses primary keys, foreign keys, unique constraints, and check constraints to maintain data integrity.

## Interview Video

**Video Link:** [`VIDEO_URL`](https://drive.google.com/file/d/1QubAnDYrOSRkvFvvDelsTUgyfFEOGE10/view?usp=sharing)

## Author

**GitHub:** https://github.com/Sadek-H

**Repository:** https://github.com/Sadek-H/Event-Hive
