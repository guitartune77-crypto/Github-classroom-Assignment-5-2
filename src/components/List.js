import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function List() {
  const API = "http://localhost:5000/books";
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchBooks();
  };

  return (
    <div className="container mt-5">
      <h2>📚 Book List</h2>
      <Link to="/update" className="btn btn-primary mb-3">
        + Add Book
      </Link>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>책 제목</th>
            <th>저자</th>
            <th>출판사</th>
            <th>출판년도</th>
            <th>페이지</th>
            <th>ISBN</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.id}>
              <td><Link to={`/detail/${b.id}`}>{b.name}</Link></td>
              <td>{b.author}</td>
              <td>{b.publisher}</td>
              <td>{b.year}</td>
              <td>{b.page}</td>
              <td>{b.isbn}</td>
              <td>
                <Link to={`/update/${b.id}`} className="btn btn-warning btn-sm me-2">
                  수정
                </Link>
                <button onClick={() => deleteBook(b.id)} className="btn btn-danger btn-sm">
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
