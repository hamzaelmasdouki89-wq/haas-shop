import React from "react";

function FAQScreen() {
  return (
    <div className="container py-5" style={{maxWidth: "800px"}}>
      <h1 className="fw-bold mb-4 text-center">Frequently Asked Questions</h1>
      <div className="accordion" id="faqAccordion">
        <div className="accordion-item mb-3">
          <h2 className="accordion-header" id="faq1">
            <button className="accordion-button fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
              What is your return policy?
            </button>
          </h2>
          <div id="collapse1" className="accordion-collapse collapse show" aria-labelledby="faq1" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              We accept returns within 30 days of purchase. Items must be unused and in original packaging. Please see our Returns page for details.
            </div>
          </div>
        </div>
        <div className="accordion-item mb-3">
          <h2 className="accordion-header" id="faq2">
            <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
              How can I contact customer service?
            </button>
          </h2>
          <div id="collapse2" className="accordion-collapse collapse" aria-labelledby="faq2" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              You can email us at <a href="mailto:support@haasshop.com">support@haasshop.com</a> or call us at <a href="tel:+1234567890">+1 234 567 890</a>.
            </div>
          </div>
        </div>
        <div className="accordion-item mb-3">
          <h2 className="accordion-header" id="faq3">
            <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
              When will my order ship?
            </button>
          </h2>
          <div id="collapse3" className="accordion-collapse collapse" aria-labelledby="faq3" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              Orders are processed within 1-2 business days. You will receive a shipping confirmation email with tracking once your order ships.
            </div>
          </div>
        </div>
        <div className="accordion-item mb-3">
          <h2 className="accordion-header" id="faq4">
            <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
              Can I change or cancel my order?
            </button>
          </h2>
          <div id="collapse4" className="accordion-collapse collapse" aria-labelledby="faq4" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              Please contact us as soon as possible if you need to change or cancel your order. We cannot guarantee changes after processing.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQScreen;
