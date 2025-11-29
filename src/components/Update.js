import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  const API = "http://localhost:5000/books";

  const [book, setBook] = useState({
    name: "",
    author: "",
    publisher: "",
    year: "",
    page: "",
    isbn: ""
  });

  const changeCount = useRef(0);

  const isCreate = !id;

  useEffect(() => {
    if (!isCreate) {
      axios.get(`${API}/${id}`).then(res => setBook(res.data));
    }
  }, [id]);

  const handleChange = async (e) => {
    const newBook = { ...book, [e.target.name]: e.target.value };
    setBook(newBook);

    changeCount.current++;

    if (!isCreate) {
      await axios.put(`${API}/${id}`, newBook);
    }
  };

  const handleCreate = async () => {
    await axios.post(API, book);
    navigate("/list");
  };

  return (
    <div className="container mt-5">
      <h2>{isCreate ? "새 책 추가" : "책 정보 수정"}</h2>

      {Object.keys(book).map(key => (
        <div className="mb-3" key={key}>
          <label className="form-label">{key}</label>
          <input
            className="form-control"
            name={key}
            value={book[key]}
            onChange={handleChange}
          />
        </div>
      ))}

      {!isCreate && (
        <p className="text-muted">
          🔄 총 <strong>{changeCount.current}</strong>회 수정됨
        </p>
      )}

      {isCreate && (
        <button className="btn btn-primary" onClick={handleCreate}>
          저장
        </button>
      )}

      <button className="btn btn-secondary ms-3" onClick={() => navigate("/list")}>
        뒤로가기
      </button>
    </div>
  );
}
