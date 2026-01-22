import React from "react";

function ReturnsScreen() {
  return (
    <div className="container py-5" style={{maxWidth: "700px"}}>
      <h1 className="fw-bold mb-4 text-center">Returns & Exchanges</h1>
      <div className="mb-4">
        <p className="lead">We want you to love your purchase! If you are not satisfied, you can return most items within 30 days of delivery.</p>
      </div>
      <ul className="list-group list-group-flush mb-4">
        <li className="list-group-item bg-white">
          <strong>Eligibility:</strong> Items must be unused, unwashed, and in original packaging with tags attached.
        </li>
        <li className="list-group-item bg-white">
          <strong>How to start a return:</strong> Email us at <a href="mailto:support@torat-bladi.com">support@torat-bladi.com</a> with your order number, or call <a href="tel:+1234567890">+1 234 567 890</a>.
        </li>
        <li className="list-group-item bg-white">
          <strong>Refunds:</strong> Once we receive and inspect your return, your refund will be processed to your original payment method within 5 business days.
        </li>
        <li className="list-group-item bg-white">
          <strong>Exchanges:</strong> For size or color exchanges, please contact us first to ensure availability.
        </li>
        <li className="list-group-item bg-white">
          <strong>Final Sale:</strong> Gift cards and items marked as Final Sale cannot be returned or exchanged.
        </li>
      </ul>
      <div className="alert alert-info mt-4">
        <strong>Questions?</strong> Contact our support team at <a href="mailto:support@torat-bladi.com">support@torat-bladi.com</a>.
      </div>
    </div>
  );
}

export default ReturnsScreen;
