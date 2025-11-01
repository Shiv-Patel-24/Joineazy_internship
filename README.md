# Joineazy Internship Platform

A full-stack web application built to manage internship assignments, group collaborations, and submissions. The platform facilitates interaction between administrators, mentors, and students through a comprehensive assignment management system.

## Features

- **User Authentication**
  - Secure login and registration system
  - Role-based access control (Admin, Student)

- **Admin Features**
  - Create and manage assignments
  - View student submissions
  - Monitor group activities
  - Administrative dashboard

- **Student Features**
  - Join and manage groups
  - Submit assignments
  - View assignment details
  - Personal dashboard
  - Collaborate with team members

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- JavaScript/JSX
- Axios for API communication

### Backend
- Node.js
- Express.js
- PostgreSQL (Database)
- JWT for authentication

## Project Structure

```
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Authentication middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   └── server.js       # Entry point
├── frontend/
│   ├── public/         # Static files
│   └── src/
│       ├── components/ # React components
│       │   ├── Admin/  # Admin-specific components
│       │   ├── Auth/   # Authentication components
│       │   └── Student/# Student-specific components
│       └── utils/      # Utility functions
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone [repository-url]
```

2. Install Backend Dependencies
```bash
cd backend
npm install
```

3. Install Frontend Dependencies
```bash
cd frontend
npm install
```

4. Set up environment variables
Create a `.env` file in the backend directory with:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=5000
```

5. Start the Backend Server
```bash
cd backend
npm start
```

6. Start the Frontend Development Server
```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Assignments
- `POST /api/assignments` - Create new assignment (Admin)
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments/:id/submit` - Submit assignment

### Groups
- `POST /api/groups` - Create new group
- `GET /api/groups` - Get user groups
- `PUT /api/groups/:id` - Update group

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License


This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
