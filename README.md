# Lost and Found

## Overview

Lost and Found is a full-stack web application designed for tracking and managing lost and found items. It provides a simple and intuitive interface for users to report, search for, and manage items.

## Tech Stack

### Frontend
- **React:** A JavaScript library for building user interfaces.
- **Vite:** A fast build tool for modern web development.
- **CSS3:** For styling the application.

### Backend
- **Node.js:** A JavaScript runtime environment.
- **Express.js:** A web application framework for Node.js.
- **PostgreSQL:** An open-source relational database.
- **JSON Web Tokens (JWT):** For secure user authentication.

## Features

-   **User Authentication:** Secure registration and login for users.
-   **Item Management:** Full CRUD (Create, Read, Update, Delete) functionality for items.
-   **Reporting:** A simple form for users to report lost or found items.
-   **Protected Routes:** Ensures that only authenticated users can access certain pages.

## Prerequisites

Make sure you have the following software installed on your machine:
- [Node.js](https://nodejs.org/) (which comes with npm)
- [PostgreSQL](https://www.postgresql.org/download/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Backend Setup

1.  Go to the `server` directory:
    ```sh
    cd server
    ```
2.  Install the dependencies:
    ```sh
    npm install
    ```
3.  Set up your database:
    - Create a new PostgreSQL database.
    - In the `server` directory, create a `.env` file.
    - Add your database connection URL to the `.env` file like this:
      ```
      DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@YOUR_HOST:YOUR_PORT/YOUR_DATABASE_NAME"
      ```

### Frontend Setup

1.  Go to the `client` directory:
    ```sh
    cd client
    ```
2.  Install the dependencies:
    ```sh
    npm install
    ```

## Running the Application

### Start the Backend

In the `server` directory, run the following command:
```sh
npm start
```
The backend server will start on the port specified in `server/index.js`.

### Start the Frontend

In the `client` directory, run the following command:
```sh
npm run dev
```
The application will be available at the URL provided by Vite (usually `http://localhost:5173`).

