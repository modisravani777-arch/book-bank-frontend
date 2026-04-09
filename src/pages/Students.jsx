import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Fetch all students
  const fetchStudents = () => {
    axios.get("http://localhost:3001/users")
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add or update student
  const saveStudent = () => {
    if (!name || !email || !password) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      // Update is optional if your backend supports, else skip
      // Currently backend does not have update student, so you can add later
      alert("Editing not supported yet, try adding new student");
    } else {
      // Add new student
      axios.post("http://localhost:3001/add-student", { name, email, password })
        .then(() => {
          fetchStudents();
          clearForm();
          setShowModal(false);
        });
    }
  };

  const deleteStudent = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    axios.delete(`http://localhost:3001/delete-student/${id}`)
      .then(() => fetchStudents());
  };

  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setPassword(student.password);
    setShowModal(true);
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setEditId(null);
  };

  return (
    <Layout>
      <h2>Students Management</h2>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content shadow">
              <div className="modal-header">
                <h5 className="modal-title">{editId ? "Edit Student" : "Add Student"}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="email"
                  className="form-control mb-2"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                <button className="btn btn-primary" onClick={saveStudent}>
                  {editId ? "Update Student" : "Add Student"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Button */}
      <div className="mb-3">
        <button className="btn btn-success" onClick={() => setShowModal(true)}>Add Student</button>
      </div>

      {/* Search */}
      <input
        className="form-control mb-2 w-25"
        placeholder="Search Students..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Students Table */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students
            .filter(student => student.name.toLowerCase().includes(search.toLowerCase()))
            .map(student => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editStudent(student)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Students;