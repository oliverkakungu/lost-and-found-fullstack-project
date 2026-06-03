# Lost & Found - Server

This is the backend for the Lost & Found application, built with Express.js and PostgreSQL.

## Setup

### Prerequisites

- Node.js
- PostgreSQL

### Installation

1.  Clone the repository.
2.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Create a `.env` file in the `server` directory and add the following environment variables:
    ```
    DATABASE_URL=postgresql://user:password@localhost:5432/lostandfound
    JWT_SECRET=your_jwt_secret
    PORT=5000
    ```
    Replace `user` and `password` with your PostgreSQL credentials.

### Database Setup

1.  Make sure your PostgreSQL server is running.
2.  Create a new database named `lostandfound`.
3.  Run the following SQL queries to create the necessary tables:

    ```sql
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(10) DEFAULT 'student', -- 'student' or 'admin'
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE items (
      id SERIAL PRIMARY KEY,
      type VARCHAR(10) NOT NULL CHECK (type IN ('lost', 'found')),
      title VARCHAR(150) NOT NULL,
      description TEXT,
      category VARCHAR(50),
      location_found VARCHAR(150),
      date_reported DATE DEFAULT CURRENT_DATE,
      status VARCHAR(20) DEFAULT 'open', -- 'open' or 'resolved'
      image_url VARCHAR(255),
      reported_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
    ```

### Running the Server

To start the server in development mode (with auto-reloading via nodemon):

```bash
npm run dev
```

To start the server in production mode:

```bash
npm start
```

The server will be running on `http://localhost:5000`.
