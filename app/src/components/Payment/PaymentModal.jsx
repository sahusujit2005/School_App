import { useEffect, useState } from "react";
import Modal from "../Modal/Modal";
import "./PaymentModal.css";

const PaymentModal = ({ isOpen, onClose, student, onPaymentSuccess }) => {
  console.log(
    "PaymentModal rendered with isOpen:",
    isOpen,
    "student:",
    student
  );
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [amount, setAmount] = useState(student?.pending || 0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Update amount when student changes
  useEffect(() => {
    if (student) {
      setAmount(student.pending || 0);
    }
  }, [student]);

  const handlePayment = async () => {
    console.log("Processing payment for student:", student);
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess({
        studentId: student?.studentId,
        amount: amount,
        method: paymentMethod,
        date: new Date().toISOString().split("T")[0],
      });
      onClose();
    }, 2000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Make Payment" size="medium">
      <div className="payment-modal">
        <div className="payment-summary">
          <h3>Payment Details</h3>
          <div className="student-info">
            <p>
              <strong>Student:</strong> {student?.name || "No student selected"}
            </p>
            <p>
              <strong>Class:</strong> {student?.class || "N/A"}
            </p>
            <p>
              <strong>Pending Amount:</strong> ₹{student?.pending || 0}
            </p>
            <p>
              <strong>Amount to Pay:</strong> ₹{amount}
            </p>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>
          <div className="method-options">
            <button
              className={`method-button ${
                paymentMethod === "card" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("card")}
            >
              Credit/Debit Card
            </button>
            <button
              className={`method-button ${
                paymentMethod === "upi" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("upi")}
            >
              UPI
            </button>
            <button
              className={`method-button ${
                paymentMethod === "netbanking" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("netbanking")}
            >
              Net Banking
            </button>
          </div>

          {paymentMethod === "card" && (
            <div className="payment-form">
              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  className="form-control"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    placeholder="MM/YY"
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="123"
                    maxLength="3"
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          )}

          {paymentMethod === "upi" && (
            <div className="payment-form">
              <div className="form-group">
                <label>UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@upi"
                  className="form-control"
                />
              </div>
            </div>
          )}

          {paymentMethod === "netbanking" && (
            <div className="payment-form">
              <div className="form-group">
                <label>Bank Account Number</label>
                <input
                  type="text"
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  placeholder="Enter account number"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <label>IFSC Code</label>
                <input
                  type="text"
                  value={ifscCode}
                  onChange={(e) => setIfscCode(e.target.value)}
                  placeholder="Enter IFSC code"
                  className="form-control"
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              min="1"
              max={student?.pending}
              className="form-control"
            />
          </div>
        </div>

        <div className="payment-actions">
          <button
            className="secondary-button"
            onClick={onClose}
            disabled={isProcessing}
          >
            Cancel
          </button>
          <button
            className="primary-button"
            onClick={handlePayment}
            disabled={isProcessing || amount <= 0}
          >
            {isProcessing ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PaymentModal;
