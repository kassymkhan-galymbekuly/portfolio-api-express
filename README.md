# Assignment 2: Web Application Architecture with Express — Personal Portfolio Management System

**Student Name:** Galymbekuly Kassymkhan
**Group:** SE-2508

## Objective

The goal of this assignment is to build a backend REST API using Node.js and Express.js for managing personal portfolio profiles. The main focus is practicing MVC architecture, modular routing with `express.Router()`, request validation middleware, and centralized error handling. No frontend is required — all endpoints are tested directly in Postman.

## Project Structure

```text
portfolio-api-express/
├── data/
│   └── profiles.json          # JSON file storing portfolio profiles
├── models/
│   └── profileModel.js        # Data access layer (read/write CRUD logic)
├── controllers/
│   └── profileController.js   # Request handlers and HTTP responses
├── routes/
│   └── profileRoutes.js       # Modular routes using express.Router()
├── middleware/
│   └── validateProfile.js     # Input validation for POST and PUT requests
├── screenshots/               # Postman testing screenshots
├── app.js                     # Express server setup, middleware, and error handling
├── package.json               # Project metadata and dependencies
├── .gitignore                 # Excludes node_modules and system files
└── README.md                  # Project report and API documentation
```

## Steps Taken

### Step 1: Project Setup
I created the `portfolio-api-express` folder, initialized the Node.js project with `npm init -y`, and installed Express using `npm install express`. I also added a `.gitignore` file to exclude `node_modules/`.

### Step 2: MVC Architecture Implementation
Instead of putting all code inside `app.js`, I separated the project into layers:
- **Model (`models/profileModel.js` + `data/profiles.json`):** Handles reading, creating, updating, and deleting profile records stored in JSON.
- **Controller (`controllers/profileController.js`):** Processes HTTP requests, calls model functions, and returns JSON responses with proper status codes (`200`, `201`, `404`). Errors are passed to `next(err)`.
- **Routes (`routes/profileRoutes.js`):** Defines all profile endpoints using `express.Router()` and connects them to the controller functions.

### Step 3: Middleware and Error Handling
- Enabled `express.json()` in `app.js` to parse incoming JSON request bodies.
- Added a custom logger middleware to print the HTTP method, URL, and timestamp for each request.
- Created `middleware/validateProfile.js` to check that `name`, `email`, `title`, and `bio` are provided and valid before `POST` and `PUT` requests. Invalid data returns `400 Bad Request`.
- Added a `404 Not Found` handler for unknown routes and a centralized error-handling middleware in `app.js` for malformed JSON (`400`) and unexpected server errors (`500`).

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK` |
| `POST` | `/api/profiles` | Create a new profile | `201 Created` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200 OK` |
| `DELETE` | `/api/profiles/:id` | Delete a profile by ID | `200 OK` |

## Postman Testing Results

### 1. GET All Profiles (`GET /api/profiles`) — 200 OK
![GET all profiles](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/get200.png))

### 2. GET Profile by ID (`GET /api/profiles/1`) — 200 OK
![GET profile by ID](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/getbyid200.png))

### 3. GET Nonexistent Profile (`GET /api/profiles/999`) — 404 Not Found
![GET nonexistent profile](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/getbyid400.png))

### 4. POST Create Profile (`POST /api/profiles`) — 201 Created
![POST create profile](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/postcreateprofile201.png))

### 5. POST Invalid / Empty Body (`POST /api/profiles`) — 400 Bad Request
![POST validation error](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/postcreateprofile400.png))

### 6. PUT Update Profile (`PUT /api/profiles/1`) — 200 OK
![PUT update profile](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/put200.png))

### 7. DELETE Profile (`DELETE /api/profiles/2`) — 200 OK
![DELETE profile](![alt text](https://github.com/kassymkhan-galymbekuly/portfolio-api-express/blob/main/screenshots/delete200.png))

## Summary

In this assignment, I built a RESTful Personal Portfolio Management API with Node.js and Express.js following the MVC pattern. I learned how to separate data logic, controllers, and modular routes using `express.Router()`, validate incoming JSON payloads with custom middleware, and handle `400`, `404`, and `500` errors consistently. Testing both valid and invalid requests in Postman helped verify that every endpoint returns the expected JSON format and HTTP status code.