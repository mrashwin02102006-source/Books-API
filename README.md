# Books REST API

A REST API built with Express, with create, read, update and delete operations on books.

## Run it

Requires Node.js 18 or later.

    npm install
    npm start

The server runs on http://localhost:3000.

## Routes

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | /books | 200 | |
| GET | /books/:id | 200 | 404 |
| POST | /books | 201 | 400 |
| PUT | /books/:id | 200 | 400, 404 |
| DELETE | /books/:id | 204 (no body) | 404 |

## Try it

These commands use bash syntax (on Windows, use Git Bash or Postman).

    curl http://localhost:3000/books
    curl http://localhost:3000/books/1
    curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title":"Dune","author":"Frank Herbert"}'
    curl -X PUT http://localhost:3000/books/1 -H "Content-Type: application/json" -d '{"title":"Emma","author":"Jane Austen"}'
    curl -i -X DELETE http://localhost:3000/books/1
    curl -i http://localhost:3000/books/99

## Decisions

- Data is kept in memory to keep the project small, so it resets on restart.
- PUT replaces the whole record, so both title and author are required.
- A missing record returns 404, and invalid input returns 400.
