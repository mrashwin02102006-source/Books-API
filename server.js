const express = require('express');

const app = express();
app.use(express.json());

// Data lives in memory, so it resets when the server restarts
let books = [{ id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien' }];
let nextId = 2;

const findBook = (id) => books.find((b) => b.id === Number(id));

const isValid = (body) =>
  ['title', 'author'].every(
    (key) => typeof body?.[key] === 'string' && body[key].trim() !== ''
  );

const notFound = (res) => res.status(404).json({ error: 'Book not found' });
const badRequest = (res) =>
  res.status(400).json({ error: 'title and author are required strings' });

app.get('/books', (req, res) => res.json(books));

app.get('/books/:id', (req, res) => {
  const book = findBook(req.params.id);
  if (!book) return notFound(res);
  res.json(book);
});

app.post('/books', (req, res) => {
  if (!isValid(req.body)) return badRequest(res);
  const book = { id: nextId++, title: req.body.title, author: req.body.author };
  books.push(book);
  res.status(201).json(book);
});

// PUT replaces the whole record, so both fields are required
app.put('/books/:id', (req, res) => {
  const book = findBook(req.params.id);
  if (!book) return notFound(res);
  if (!isValid(req.body)) return badRequest(res);
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const book = findBook(req.params.id);
  if (!book) return notFound(res);
  books = books.filter((b) => b !== book);
  res.status(204).end();
});

// Unknown routes and errors also answer in JSON
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const error = status === 400 ? 'Invalid JSON' : 'Request failed';
  res.status(status).json({ error });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
