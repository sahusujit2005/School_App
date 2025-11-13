import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import PaymentModal from "../../components/Payment/PaymentModal";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentFees = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activeTab, setActiveTab] = useState("fees");

  // Mock student fee data (in a real app, this would come from props or API)
  const studentFees = {
    name: "John Doe",
    class: "10A",
    totalFees: 5800,
    paid: 2900,
    pending: 2900,
    lastPayment: "2023-02-15",
  };

  const handleMakePayment = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (paymentDetails) => {
    console.log("Payment successful:", paymentDetails);
    // In a real app, you would update the student fees data here
    alert(`Payment of ₹${paymentDetails.amount} successful!`);
    setShowPaymentModal(false);
  };

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
  };

  return (
    <div className="student-dashboard">
      <Header
        title="My Fees"
        userRole="Student"
        userName="Student User"
        onLogout={handleLogout}
      />

      <div className="dashboard-layout">
        <Sidebar
          userRole="student"
          activeItem={activeTab}
          onItemClick={handleSidebarItemClick}
        />

        <div className="dashboard-content">
          <div className="section">
            <Card title="Fee Details">
              <div className="fee-details">
                <div className="fee-row">
                  <span>Student Name:</span>
                  <span>{studentFees.name}</span>
                </div>
                <div className="fee-row">
                  <span>Class:</span>
                  <span>{studentFees.class}</span>
                </div>
                <div className="fee-row">
                  <span>Total Fees:</span>
                  <span>₹{studentFees.totalFees}</span>
                </div>
                <div className="fee-row">
                  <span>Paid Amount:</span>
                  <span>₹{studentFees.paid}</span>
                </div>
                <div className="fee-row pending">
                  <span>Pending Amount:</span>
                  <span>₹{studentFees.pending}</span>
                </div>
                <div className="fee-row">
                  <span>Last Payment:</span>
                  <span>{studentFees.lastPayment}</span>
                </div>
              </div>

              {studentFees.pending > 0 && (
                <div className="payment-section">
                  <button
                    className="primary-button"
                    onClick={handleMakePayment}
                  >
                    Make Payment
                  </button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        student={studentFees}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default StudentFees;
