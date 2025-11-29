const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = __dirname + "/books.json";

app.get("/books", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  res.json(data.books);
});

app.post("/books", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const newBook = { id: Date.now(), ...req.body };
  data.books.push(newBook);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json(newBook);
});

app.put("/books/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const bookId = Number(req.params.id);

  data.books = data.books.map(b =>
    b.id === bookId ? { ...b, ...req.body } : b
  );

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "updated" });
});

app.delete("/books/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const bookId = Number(req.params.id);

  data.books = data.books.filter(b => b.id !== bookId);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ message: "deleted" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
