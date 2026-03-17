import { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  _id?: string;
  name: string;
  class: string;
  phone: string;
  branch: string;
  session: string;
}

export default function Students() {

  const [data, setData] = useState<Student>({
    name: "",
    class: "",
    phone: "",
    branch: "",
    session: ""
  });

  const [students, setStudents] = useState<Student[]>([]);

  const handleChange = (e: any) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const addStudent = async () => {
    try {
      await axios.post("http://localhost:5000/api/student/add-student", data);

      alert("Student Added");
      fetchStudents();

      // reset form
      setData({
        name: "",
        class: "",
        phone: "",
        branch: "",
        session: ""
      });

    } catch (err) {
      console.error(err);
    }
  };

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/student/all-students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        padding: 20
      }}
    >
      <div style={{ maxWidth: 900, margin: "auto" }}>

        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          Students - Toppers Classes
        </h2>

        {/* FORM CARD */}
        <div
          style={{
            background: "#fff",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            marginBottom: 30
          }}
        >
          <h3>Add Student</h3>

          <div style={{ display: "grid", gap: 10 }}>

            <input name="name" placeholder="Name" value={data.name} onChange={handleChange} />
            <input name="class" placeholder="Class" value={data.class} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={data.phone} onChange={handleChange} />
            <input name="branch" placeholder="Branch" value={data.branch} onChange={handleChange} />
            <input name="session" placeholder="Session" value={data.session} onChange={handleChange} />

            <button
              onClick={addStudent}
              style={{
                padding: 12,
                background: "#4CAF50",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Add Student
            </button>

          </div>
        </div>

        {/* LIST */}
        <h3 style={{ marginBottom: 15 }}>Student List</h3>

        <div style={{ display: "grid", gap: 15 }}>
          {students.map((s) => (
            <div
              key={s._id}
              style={{
                background: "#fff",
                padding: 15,
                borderRadius: 10,
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <p style={{ margin: 0, fontWeight: "bold", fontSize: 16 }}>
                  {s.name}
                </p>
                <p style={{ margin: "5px 0", color: "#555" }}>
                  Class: {s.class} | Session: {s.session}
                </p>
                <p style={{ margin: 0, color: "#777" }}>
                  📞 {s.phone} | {s.branch}
                </p>
              </div>

              {/* Future buttons */}
              <div>
                <button
                  style={{
                    padding: "6px 10px",
                    background: "#2196F3",
                    color: "#fff",
                    border: "none",
                    borderRadius: 5,
                    marginRight: 5
                  }}
                >
                  Edit
                </button>

                <button
                  style={{
                    padding: "6px 10px",
                    background: "#f44336",
                    color: "#fff",
                    border: "none",
                    borderRadius: 5
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}