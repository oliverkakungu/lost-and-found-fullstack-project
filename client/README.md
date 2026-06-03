# Lost & Found - Client

This is the frontend for the Lost & Found application, built with React and Vite.

## Setup

### Prerequisites

- Node.js

### Installation

1.  Navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `client` directory and add the following environment variable:
    ```
    VITE_API_URL=http://localhost:5000/api
    ```
    This should point to your running backend API.

### Running the Client

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Features

- User registration and login with JWT authentication.
- View lost and found items.
- Report new lost or found items (authentication required).
- Search and filter items.
- Upload images for items.
- Edit and delete your own reported items.
- Mark items as "resolved".
- Responsive design for mobile and desktop.
