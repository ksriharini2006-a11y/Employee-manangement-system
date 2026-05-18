import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [emps, setEmps] = useState([]);
  const [form, setForm] = useState({
    name: "",
    empId: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/employees");
    setEmps(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const saveEmp = async () => {
    if (editId) {
      await axios.put(`http://localhost:5000/api/employees/${editId}`, form);
    } else {
      await axios.post("http://localhost:5000/api/employees", form);
    }

    setForm({
      name: "",
      empId: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: "",
      joiningDate: ""
    });

    setEditId(null);
    fetchData();
  };

  const editEmp = (emp) => {
    setForm({
      name: emp.name || "",
      empId: emp.empId || "",
      email: emp.email || "",
      phone: emp.phone || "",
      department: emp.department || "",
      designation: emp.designation || "",
      salary: emp.salary || "",
      joiningDate: emp.joiningDate || ""
    });

    setEditId(emp._id);
  };

  const deleteEmp = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    fetchData();
  };

  return (
    <div className="dashboard">
      <h1>Employee Dashboard</h1>

      <div className="form-box">
        <h3>Add / Edit Employee</h3>

        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Employee ID" value={form.empId} onChange={e => setForm({ ...form, empId: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
        <input placeholder="Designation" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} />
        <input placeholder="Salary" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
        <input type="date" value={form.joiningDate} onChange={e => setForm({ ...form, joiningDate: e.target.value })} />

        <button onClick={saveEmp}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div className="table-box">
        <h3>Employee List</h3>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Dept</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {emps.map(emp => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <button onClick={() => editEmp(emp)}>Edit</button>
                  <button onClick={() => deleteEmp(emp._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}