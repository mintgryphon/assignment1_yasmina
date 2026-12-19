# Movies REST API

**Student:** Yasmina Roziyeva  
**Student ID:** 250422  
**Group:** SE-2533

## 1. Project Description

This project is a REST API for managing movie records, developed using pure Node.js without Express or other web frameworks.

The API supports CRUD operations:
- Create movies
- Read all movies or a single movie
- Update movie information
- Delete movies

Movie data is stored in a local JSON file.

## 2. Technologies Used

- Node.js
- Built-in HTTP module
- File System module (`fs/promises`)
- JSON for data storage and API responses
- Postman for API testing

## 3. Project Structure

```text
assignment1-roziyeva/
│
├── src/
│   ├── server.js
│   ├── router.js
│   ├── handlers.js
│   ├── storage.js
│   ├── validate.js
│   └── utils.js
│
├── data/
│   └── movies.json
│
├── postman/
│   └── assignment1.postman_collection.json
│
├── package.json
├── .gitignore
└── README.md
```

## 4. Installation and запуск

Make sure Node.js is installed.

1. Clone or download the repository.
2. Open the project folder in the terminal.
3. Start the server:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

No additional npm packages are required.

## 5. API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Get all movies |
| GET | `/api/movies/:id` | Get a movie by ID |
| POST | `/api/movies` | Create a new movie |
| PUT | `/api/movies/:id` | Replace a movie |
| PATCH | `/api/movies/:id` | Partially update a movie |
| DELETE | `/api/movies/:id` | Delete a movie |

### Filtering

Movies can be filtered by genre:

```text
GET /api/movies?genre=Sci-Fi
```

## 6. Movie Data Structure

Each movie contains the following fields:

| Field | Type | Description |
|---|---|---|
| id | String | Unique movie identifier |
| title | String | Movie title |
| genre | String | Movie genre |
| year | Integer | Release year |
| rating | Number | Movie rating from 0 to 10 |
| createdAt | String | Creation timestamp |
| updatedAt | String | Last update timestamp |

### Example POST Request

```json
{
    "title": "Avatar",
    "genre": "Sci-Fi",
    "year": 2009,
    "rating": 7.9
}
```

The server automatically generates the movie ID and timestamps.

## 7. Validation

The API validates incoming movie data:

- `title` must be a non-empty string.
- `genre` must be a non-empty string.
- `year` must be an integer between 1888 and the current year.
- `rating` must be a number between 0 and 10.

Invalid data returns a `400 Bad Request` response.

## 8. HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 500 | Internal Server Error |

## 9. API Testing

The API can be tested using Postman.

The Postman collection is located in:

```text
postman/assignment1.postman_collection.json
```

Import the collection into Postman and send requests to test the API endpoints.