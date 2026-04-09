import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Books() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");

  const fetchBooks = () => {
    axios.get("http://localhost:3001/books")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const saveBook = () => {
    if (!title || !author || !category || !quantity) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      axios.put(`http://localhost:3001/update-book/${editId}`, {
        title, author, category, quantity
      }).then(() => {
        fetchBooks();
        clearForm();
        setShowModal(false);
      });
    } else {
      axios.post("http://localhost:3001/add-book", {
        title, author, category, quantity
      }).then(() => {
        fetchBooks();
        clearForm();
        setShowModal(false);
      });
    }
  };

  const clearForm = () => {
    setTitle("");
    setAuthor("");
    setCategory("");
    setQuantity("");
    setEditId(null);
  };

  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
    setQuantity(book.quantity);
    setShowModal(true);
  };

  const deleteBook = (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    axios.delete(`http://localhost:3001/delete-book/${id}`)
      .then(() => fetchBooks());
  };

  return (
    <Layout>
      <h2>Books</h2>

      {/* Add/Edit Modal (ADMIN ONLY) */}
      {user?.role === "admin" && showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content shadow">
              <div className="modal-header">
                <h5 className="modal-title">{editId ? "Edit Book" : "Add Book"}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <input className="form-control mb-2" placeholder="Title"
                  value={title} onChange={(e) => setTitle(e.target.value)} />

                <input className="form-control mb-2" placeholder="Author"
                  value={author} onChange={(e) => setAuthor(e.target.value)} />

                <input className="form-control mb-2" placeholder="Category"
                  value={category} onChange={(e) => setCategory(e.target.value)} />

                <input type="number" className="form-control mb-2"
                  placeholder="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary"
                  onClick={() => setShowModal(false)}>Close</button>

                <button className="btn btn-primary" onClick={saveBook}>
                  {editId ? "Update Book" : "Add Book"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Book Button (ADMIN ONLY) */}
      {user?.role === "admin" && (
        <div className="mb-3">
          <button className="btn btn-success"
            onClick={() => setShowModal(true)}>
            Add Book
          </button>
        </div>
      )}

      {/* Search */}
      <input
        className="form-control mb-2 w-25"
        placeholder="Search Books..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Books Table */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Available</th>
            {user?.role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {books
            .filter(book =>
              book.title.toLowerCase().includes(search.toLowerCase())
            )
            .map(book => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>{book.available}</td>

                {user?.role === "admin" && (
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => editBook(book)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteBook(book.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Books;