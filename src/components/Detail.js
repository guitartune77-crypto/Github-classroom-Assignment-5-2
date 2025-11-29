import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function Detail() {
  const { id } = useParams();
  const API = "http://localhost:5000/books";
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`${API}/${id}`).then(res => setBook(res.data));
  }, [id]);

  if (!book) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>📖 책 상세정보</h2>
      <ul className="list-group">
        {Object.keys(book).map(key => (
          <li key={key} className="list-group-item">
            <strong>{key}: </strong> {book[key]}
          </li>
        ))}
      </ul>

      <Link to={`/update/${book.id}`} className="btn btn-warning mt-3">
        수정하기
      </Link>
      <Link to="/list" className="btn btn-secondary mt-3 ms-2">
        목록으로
      </Link>
    </div>
  );
}
