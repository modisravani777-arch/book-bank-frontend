import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Issue() {
  const [books, setBooks] = useState([]);
  const [issued, setIssued] = useState([]);
  const [userId, setUserId] = useState("");
  const [bookId, setBookId] = useState("");
  const [dueDate, setDueDate] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchBooks = () =>
    axios.get("http://localhost:3001/books").then(res => setBooks(res.data));

  const fetchIssued = () => {
    axios.get("http://localhost:3001/issued-books")
      .then(res => {
        if (user.role === "admin") {
          setIssued(res.data);
        } else {
          const filtered = res.data.filter(
            item => item.user_id === user.id
          );
          setIssued(filtered);
        }
      });
  };

  useEffect(() => {
    fetchBooks();
    fetchIssued();
  }, []);

  const issueBook = () => {
    const finalUserId =
      user.role === "student" ? user.id : userId;

    if (!finalUserId || !bookId || !dueDate) {
      alert("Fill all fields");
      return;
    }

    axios.post("http://localhost:3001/issue-book", {
      user_id: finalUserId,
      book_id: bookId,
      due_date: dueDate
    }).then(() => {
      fetchBooks();
      fetchIssued();
      setUserId("");
      setBookId("");
      setDueDate("");
    });
  };

  const returnBook = (id) => {
    if (!window.confirm("Return this book?")) return;

    axios.put(`http://localhost:3001/return-book/${id}`)
      .then(() => {
        fetchBooks();
        fetchIssued();
      });
  };

  const deleteIssue = (id) => {
    if (!window.confirm("Delete this record?")) return;

    axios.delete(`http://localhost:3001/delete-issued/${id}`)
      .then(() => {
        fetchIssued();
        fetchBooks();
      });
  };

  return (
    <Layout>
      <h2>Issue Books</h2>

      <div className="card shadow p-3 mb-4">
        <div className="row g-2">

          {/* Student ID only for admin */}
          {user.role === "admin" && (
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Student ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
            </div>
          )}

          <div className="col-md-3">
            <select
              className="form-control"
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
            >
              <option value="">Select Book</option>
              {books
                .filter(b => b.available > 0)
                .map(book => (
                  <option key={book.id} value={book.id}>
                    {book.title} ({book.available})
                  </option>
                ))}
            </select>
          </div>

          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <button
              className="btn btn-primary w-100"
              onClick={issueBook}
            >
              Issue Book
            </button>
          </div>

        </div>
      </div>

      <div className="card shadow p-3">
        <h5>Issued Books</h5>

        <table className="table table-bordered mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Book</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {issued.map(item => (
              <tr key={item.id}>
                <td>{item.user_id}</td>
                <td>{item.name}</td>
                <td>{item.title}</td>
                <td>{new Date(item.issue_date).toLocaleDateString()}</td>
                <td>{new Date(item.due_date).toLocaleDateString()}</td>
                <td>{item.status}</td>
                <td>
                  {item.status === "issued" && (
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => returnBook(item.id)}
                    >
                      Return
                    </button>
                  )}

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteIssue(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </Layout>
  );
}

export default Issue;