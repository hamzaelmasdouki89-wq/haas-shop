import { IoHome } from "react-icons/io5";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiHelpCircle,
  FiRotateCcw,
  FiInstagram,
  FiFacebook,
  FiTwitter,
} from "react-icons/fi";
import { useState } from "react";
function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [message, setMessage] = useState("");

  function validateEmail(email) {
    // Simple email regex
    return /^\S+@\S+\.\S+$/.test(email);
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (validateEmail(email)) {
      setStatus("success");
      setMessage("Thank you for subscribing!");
      setEmail("");
    } else {
      setStatus("error");
      setMessage("Please enter a valid email address.");
    }
  };

  return (
    <footer className="border-top bg-white text-dark py-5 mt-5">
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-4">
            <div className="fw-bold fs-4 mb-2 letter-spacing-2">
              Torat-Bladi
            </div>
            <div className="text-muted mb-2">© {currentYear} Torat-Bladi</div>
          </div>
          <div className="col-6 col-md-3">
            <div className="fw-bold mb-2 fs-6">Shop</div>
            <Link to="/" className="d-block text-dark mb-1">
              Home
            </Link>
            <Link to="/cart" className="d-block text-dark">
              Cart
            </Link>
          </div>
          <div className="col-6 col-md-5">
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                fontSize: "1rem",
              }}>
              Customer Service
            </div>
            <div className="mb-2">
              <a
                href="mailto:support@haasshop.com"
                style={{
                  color: "#111",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}>
                <FiMail style={{ fontSize: "1.1em" }} /> Email
              </a>
              <a
                href="tel:+1234567890"
                style={{
                  color: "#111",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "4px",
                }}>
                <FiPhone style={{ fontSize: "1.1em" }} /> +1 234 567 890
              </a>
            </div>
            <div className="mb-2">
              <a
                href="/faq"
                style={{
                  color: "#111",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}>
                <FiHelpCircle style={{ fontSize: "1.1em" }} /> FAQ
              </a>
            </div>
            <div>
              <a
                href="/returns"
                style={{
                  color: "#111",
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}>
                <FiRotateCcw style={{ fontSize: "1.1em" }} /> Returns
              </a>
            </div>
          </div>
          <div style={{ flex: "1 1 220px", minWidth: "180px" }}>
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "12px",
                fontSize: "1rem",
              }}>
              Newsletter
            </div>
            <form 
              style={{ display: "flex", gap: "8px", marginBottom: "12px" }}
              onSubmit={handleNewsletterSubmit}
              aria-label="Newsletter subscription form"
              noValidate
            >
              <div style={{ flex: "1", position: "relative" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus(null);
                    setMessage("");
                  }}
                  placeholder="Email address"
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: `1px solid ${status === 'error' ? '#dc3545' : '#bbb'}`,
                    borderRadius: "2px",
                    fontSize: "0.95rem",
                  }}
                  aria-label="Email address for newsletter"
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'email-error' : undefined}
                  required
                />
              <button
                type="submit"
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "2px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  whiteSpace: 'nowrap'
                }}
                aria-label="Subscribe to newsletter">
                Sign Up
              </button>
              </div>
            </form>
            {status === "success" && (
              <div
                role="alert"
                style={{
                  color: "#198754",
                  fontSize: "0.97rem",
                  marginBottom: "10px",
                }}
                aria-live="polite">
                {message}
              </div>
            )}
            {status === "error" && (
              <div
                id="email-error"
                role="alert"
                style={{
                  color: "#dc3545",
                  fontSize: "0.97rem",
                  marginBottom: "10px",
                  position: 'absolute',
                  bottom: '-20px',
                  left: 0
                }}
                aria-live="assertive">
                {message}
              </div>
            )}
            <div style={{ display: "flex", gap: "18px" }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ color: "#111", fontSize: "1.4rem" }}>
                <FiInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{ color: "#111", fontSize: "1.4rem" }}>
                <FiFacebook />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                style={{ color: "#111", fontSize: "1.4rem" }}>
                <FiTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          footer .container { flex-direction: column !important; gap: 24px !important; align-items: flex-start !important; }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
