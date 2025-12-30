# Node.js Role-Based Access Control (RBAC)

A secure and scalable REST API implementation using Node.js, Express, and MongoDB, featuring robust authentication and Role-Based Access Control (RBAC). A perfect starting point for applications requiring tiered user permissions.

## 🚀 Features

- **Authentication**:
  - User Registration & Login
  - BCrypt password hashing
  - JWT (JSON Web Token) for secure stateless sessions
- **Authorization (RBAC)**:
  - Middleware-based permission checking
  - Hierarchical Role Handling (`Admin`, `Manager`, `User`)
- **Security**:
  - Request validation
  - Protected API routes
- **Database**:
  - Mongoose integration for MongoDB
  - Schema-based data modeling

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT, BCrypt
- **Environment**: Dotenv

## 📦 Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd NodeJS\ RBAC
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/rbac-db
    JWT_SECRET=your_super_secret_key
    ```

## 🏃‍♂️ Running the app

```bash
# Development mode (with nodemon)
npm run dev

# Start directly
node src/index.js
```

The server will start on port `3000` (or as defined in your `.env`).

## 📡 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint    | Description           |
| ------ | ----------- | --------------------- |
| POST   | `/register` | Register a new user   |
| POST   | `/login`    | Login and receive JWT |

#### Register Payload Example

```json
{
  "username": "alice",
  "password": "strongpassword",
  "role": "admin"
}
```

_(Valid roles: `user`, `admin`, `manager`)_

---

### Protected User Routes (`/api/users`)

All routes require a valid **Bearer Token** in the authorization header:
`Authorization: Bearer <your_access_token>`

| Method | Endpoint   | Allowed Roles              | Description       |
| ------ | ---------- | -------------------------- | ----------------- |
| GET    | `/admin`   | `admin`                    | Admin only area   |
| GET    | `/manager` | `admin`, `manager`         | Manager area      |
| GET    | `/user`    | `admin`, `manager`, `user` | General user area |

## 📂 Project Structure

```bash
src/
├── config/             # Database connection setup
├── controllers/        # Request handlers (Auth logic)
├── middlewares/        # Auth & Role verification middleware
├── models/             # Mongoose schemas (User)
├── routes/             # API Route definitions
└── index.js            # App entry point
```

## 🛡️ Roles Overview

- **Admin**: Full access to all endpoints.
- **Manager**: Access to Manager and User endpoints.
- **User**: Read access to general User endpoints only.

## 📄 License

This project is licensed under the ISC License.
