import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import PaymentModal from "../../components/Payment/PaymentModal";
import "./FeesManagement.css";

const FeesManagement = () => {
  console.log("FeesManagement component rendered");
  const [showAddFeeModal, setShowAddFeeModal] = useState(false);
  const [showRecordPaymentModal, setShowRecordPaymentModal] = useState(false);
  const [showGenerateReceiptModal, setShowGenerateReceiptModal] =
    useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  console.log("showPaymentModal state:", showPaymentModal);
  const [selectedStudent, setSelectedStudent] = useState(null);
  console.log("selectedStudent state:", selectedStudent);

  // Mock fee structure data
  const [feeStructures] = useState([
    {
      id: 1,
      class: "10A",
      tuition: 5000,
      library: 500,
      sports: 300,
      total: 5800,
    },
    {
      id: 2,
      class: "10B",
      tuition: 5000,
      library: 500,
      sports: 300,
      total: 5800,
    },
    {
      id: 3,
      class: "11A",
      tuition: 6000,
      library: 600,
      sports: 400,
      total: 7000,
    },
  ]);

  // Mock student fee data
  const [studentFees, setStudentFees] = useState([
    {
      id: 1,
      studentId: 1,
      name: "John Doe",
      class: "10A",
      totalFees: 5800,
      paid: 2900,
      pending: 2900,
      lastPayment: "2023-02-15",
    },
    {
      id: 2,
      studentId: 2,
      name: "Jane Smith",
      class: "10B",
      totalFees: 5800,
      paid: 5800,
      pending: 0,
      lastPayment: "2023-03-01",
    },
    {
      id: 3,
      studentId: 3,
      name: "Robert Johnson",
      class: "11A",
      totalFees: 7000,
      paid: 3500,
      pending: 3500,
      lastPayment: "2023-02-20",
    },
  ]);

  const [feeData, setFeeData] = useState({
    class: "",
    tuition: "",
    library: "",
    sports: "",
  });

  const [paymentData, setPaymentData] = useState({
    studentId: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    method: "cash",
  });

  const handleAddFeeStructure = () => {
    setFeeData({
      class: "",
      tuition: "",
      library: "",
      sports: "",
    });
    setShowAddFeeModal(true);
  };

  const handleRecordPayment = (student) => {
    setSelectedStudent(student);
    setPaymentData({
      studentId: student.studentId,
      amount: "",
      date: new Date().toISOString().split("T")[0],
      method: "cash",
    });
    setShowRecordPaymentModal(true);
  };

  const handleMakePayment = (student) => {
    console.log("Making payment for student:", student);
    setSelectedStudent(student);
    setShowPaymentModal(true);
  };

  const handleGenerateReceipt = (student) => {
    setSelectedStudent(student);
    setShowGenerateReceiptModal(true);
  };

  const handleFeeFormChange = (e) => {
    const { name, value } = e.target;
    setFeeData({
      ...feeData,
      [name]: value,
    });
  };

  const handlePaymentFormChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({
      ...paymentData,
      [name]: value,
    });
  };

  const handleSaveFeeStructure = () => {
    // Save fee structure logic
    console.log("Fee structure saved:", feeData);
    setShowAddFeeModal(false);
  };

  const handleSavePayment = () => {
    // Save payment logic
    console.log("Payment recorded:", paymentData);
    setShowRecordPaymentModal(false);
  };

  const handlePaymentSuccess = (paymentDetails) => {
    console.log("Payment successful:", paymentDetails);
    // Update student fees data
    setStudentFees((prevFees) =>
      prevFees.map((student) => {
        if (student.studentId === paymentDetails.studentId) {
          const newPaid = student.paid + parseFloat(paymentDetails.amount);
          const newPending = student.totalFees - newPaid;
          return {
            ...student,
            paid: newPaid,
            pending: newPending,
            lastPayment: paymentDetails.date,
          };
        }
        return student;
      })
    );
  };

  const handlePrintReceipt = () => {
    // Print receipt logic
    console.log("Receipt generated for:", selectedStudent);
    setShowGenerateReceiptModal(false);
  };

  return (
    <div className="fees-management">
      <div className="management-header">
        <h1>Fees Management</h1>
        <button className="primary-button" onClick={handleAddFeeStructure}>
          Add Fee Structure
        </button>
      </div>

      <div className="fees-content">
        <div className="fees-section">
          <Card title="Fee Structure">
            <div className="table-container">
              <table className="fees-table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Tuition Fee</th>
                    <th>Library Fee</th>
                    <th>Sports Fee</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {feeStructures.map((fee) => (
                    <tr key={fee.id}>
                      <td>{fee.class}</td>
                      <td>₹{fee.tuition}</td>
                      <td>₹{fee.library}</td>
                      <td>₹{fee.sports}</td>
                      <td>₹{fee.total}</td>
                      <td>
                        <button className="action-button edit">Edit</button>
                        <button className="action-button delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="fees-section">
          <Card title="Student Fees">
            <div className="table-container">
              <table className="fees-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Class</th>
                    <th>Total Fees</th>
                    <th>Paid</th>
                    <th>Pending</th>
                    <th>Last Payment</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {studentFees.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.class}</td>
                      <td>₹{student.totalFees}</td>
                      <td>₹{student.paid}</td>
                      <td
                        className={student.pending > 0 ? "pending-amount" : ""}
                      >
                        ₹{student.pending}
                      </td>
                      <td>{student.lastPayment}</td>
                      <td>
                        {student.pending > 0 && (
                          <button
                            className="action-button edit"
                            onClick={() => handleRecordPayment(student)}
                          >
                            Record Payment
                          </button>
                        )}
                        {student.pending > 0 && (
                          <button
                            className="action-button pay"
                            onClick={() => {
                              console.log(
                                "Make Payment button clicked for student:",
                                student
                              );
                              handleMakePayment(student);
                            }}
                          >
                            Make Payment
                          </button>
                        )}
                        {student.pending === 0 && (
                          <button
                            className="action-button view"
                            onClick={() => handleGenerateReceipt(student)}
                          >
                            Generate Receipt
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      {/* Add Fee Structure Modal */}
      <Modal
        isOpen={showAddFeeModal}
        onClose={() => setShowAddFeeModal(false)}
        title="Add Fee Structure"
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="class">Class</label>
            <input
              type="text"
              id="class"
              name="class"
              value={feeData.class}
              onChange={handleFeeFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tuition">Tuition Fee</label>
            <input
              type="number"
              id="tuition"
              name="tuition"
              value={feeData.tuition}
              onChange={handleFeeFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="library">Library Fee</label>
            <input
              type="number"
              id="library"
              name="library"
              value={feeData.library}
              onChange={handleFeeFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="sports">Sports Fee</label>
            <input
              type="number"
              id="sports"
              name="sports"
              value={feeData.sports}
              onChange={handleFeeFormChange}
              className="form-control"
            />
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowAddFeeModal(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSaveFeeStructure}>
              Add Structure
            </button>
          </div>
        </div>
      </Modal>

      {/* Record Payment Modal */}
      <Modal
        isOpen={showRecordPaymentModal}
        onClose={() => setShowRecordPaymentModal(false)}
        title={`Record Payment - ${selectedStudent?.name}`}
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={paymentData.amount}
              onChange={handlePaymentFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={paymentData.date}
              onChange={handlePaymentFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="method">Payment Method</label>
            <select
              id="method"
              name="method"
              value={paymentData.method}
              onChange={handlePaymentFormChange}
              className="form-control"
            >
              <option value="cash">Cash</option>
              <option value="bank">Bank Transfer</option>
              <option value="card">Credit/Debit Card</option>
              <option value="cheque">Cheque</option>
            </select>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowRecordPaymentModal(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSavePayment}>
              Record Payment
            </button>
          </div>
        </div>
      </Modal>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        student={selectedStudent}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Generate Receipt Modal */}
      <Modal
        isOpen={showGenerateReceiptModal}
        onClose={() => setShowGenerateReceiptModal(false)}
        title={`Fee Receipt - ${selectedStudent?.name}`}
      >
        <div className="receipt-preview">
          <div className="receipt-header">
            <h2>School Name</h2>
            <p>Fee Receipt</p>
          </div>

          <div className="receipt-details">
            <p>
              <strong>Student:</strong> {selectedStudent?.name}
            </p>
            <p>
              <strong>Class:</strong> {selectedStudent?.class}
            </p>
            <p>
              <strong>Date:</strong> {new Date().toLocaleDateString()}
            </p>
            <p>
              <strong>Total Fees:</strong> ₹{selectedStudent?.totalFees}
            </p>
            <p>
              <strong>Amount Paid:</strong> ₹{selectedStudent?.paid}
            </p>
            <p>
              <strong>Balance:</strong> ₹{selectedStudent?.pending}
            </p>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowGenerateReceiptModal(false)}
            >
              Close
            </button>
            <button className="primary-button" onClick={handlePrintReceipt}>
              Print Receipt
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FeesManagement;
