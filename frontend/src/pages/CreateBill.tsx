import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import axios from "axios";

interface BillData {
  branchName: string;
  studentName: string;
  class: string;
  session: string;
  month: string;
  feeType: string;
  totalAmount: number;
  paidAmount: number;
  depositedBy: string;
  paymentMode: string;
  signedBy: string;
}

interface Student {
  _id: string;
  name: string;
  class: string;
  branch: string;
}

export default function CreateBill() {

  const [data, setData] = useState<BillData>({
    branchName: "",
    studentName: "",
    class: "",
    session: "",
    month: "",
    feeType: "",
    totalAmount: 0,
    paidAmount: 0,
    depositedBy: "",
    paymentMode: "",
    signedBy: ""
  });

  const [students, setStudents] = useState<Student[]>([]);
  const [billId, setBillId] = useState<string | null>(null);

  // 🔥 Balance Auto Calculation
  const balance = data.totalAmount - data.paidAmount;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]:
        name === "totalAmount" || name === "paidAmount"
          ? Number(value)
          : value
    });
  };

  // Fetch Students
  useEffect(() => {
    const fetchStudents = async () => {
      const res = await axios.get("http://localhost:5000/api/student/all-students");
      setStudents(res.data);
    };
    fetchStudents();
  }, []);

  // Student Select
  const handleStudentSelect = (e: ChangeEvent<HTMLSelectElement>) => {
    const student = students.find(s => s._id === e.target.value);

    if (student) {
      setData({
        ...data,
        studentName: student.name,
        class: student.class,
        branchName: student.branch
      });
    }
  };

  const submitBill = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/bill/create-bill",
        data
      );

      alert("Bill Created Successfully");
      setBillId(res.data.bill._id);

    } catch (error) {
      console.error(error);
      alert("Error creating bill");
    }
  };

  const downloadBill = () => {
    if (!billId) return;

    window.open(
      `http://localhost:5000/api/bill/download-bill/${billId}`,
      "_blank"
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6f9", padding: 20 }}>
      <div style={{ maxWidth: 700, margin: "auto" }}>

        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          Create Bill - Toppers Classes
        </h2>

        {/* FORM CARD */}
        <div style={{
          background: "#fff",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}>

          <div style={{ display: "grid", gap: 12 }}>

            {/* Student */}
            <select onChange={handleStudentSelect}>
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.class})
                </option>
              ))}
            </select>

            {/* Auto Fields */}
            <input value={data.branchName} placeholder="Branch" readOnly />
            <input value={data.class} placeholder="Class" readOnly />

            {/* Session */}
            <input name="session" placeholder="Session (2025-26)" onChange={handleChange} />

            {/* Month */}
            <select name="month" onChange={handleChange}>
              <option value="">Select Month</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>

            {/* Fee Type */}
            <select name="feeType" onChange={handleChange}>
              <option value="">Select Fee Type</option>
              <option value="Regular">Regular</option>
              <option value="Other">Other</option>
            </select>

            {/* Amount */}
            <input name="totalAmount" type="number" placeholder="Total Amount" onChange={handleChange} />
            <input name="paidAmount" type="number" placeholder="Paid Amount" onChange={handleChange} />

            {/* 🔥 Balance Display */}
            <div style={{
              background: "#eee",
              padding: 10,
              borderRadius: 6,
              fontWeight: "bold"
            }}>
              Balance: ₹ {balance}
            </div>

            {/* Deposited By */}
            <input name="depositedBy" placeholder="Deposited By" onChange={handleChange} />

            {/* Payment Mode */}
            <select name="paymentMode" onChange={handleChange}>
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
            </select>

            {/* Signed By */}
            <select name="signedBy" onChange={handleChange}>
              <option value="Bhabani Shankar Mohapatra">Bhabani Shankar Mohapatra</option>
              <option value="Himanshu Puthal">Himanshu Puthal</option>
            </select>

            {/* Buttons */}
            <button
              onClick={submitBill}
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
              Create Bill
            </button>

            {billId && (
              <button
                onClick={downloadBill}
                style={{
                  padding: 12,
                  background: "#2196F3",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer"
                }}
              >
                Download PDF
              </button>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}