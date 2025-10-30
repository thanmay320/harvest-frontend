import React from "react";
import { BiMailSend, BiPhoneCall, BiLogoWhatsapp, BiMap } from "react-icons/bi";

const Contact = () => {
  const sectionStyle = {
    background: "linear-gradient(to right, #f0f4ff, #ffffff)",
    padding: "60px 20px",
    minHeight: "80vh",
  };

  const headingStyle = {
    textAlign: "center",
    fontSize: "42px",
    fontWeight: "700",
    color: "#0d6efd",
    marginBottom: "30px",
    textTransform: "uppercase",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    padding: "30px",
  };

  const iconStyle = {
    color: "#0d6efd",
    fontSize: "22px",
    marginRight: "10px",
  };

  const contactText = {
    fontSize: "18px",
    color: "#333",
  };

  return (
    <div style={sectionStyle}>
      <h1 style={headingStyle}>Contact Us</h1>

      <div className="container">
        <div className="row align-items-center">
          {/* Left Image Section */}
          <div className="col-md-6 mb-4">
            <img
              src="/contact.jpg"
              alt="Contact Us"
              style={{
                width: "80%",
                borderRadius: "15px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              }}
            />
          </div>

          {/* Contact Details */}
          <div className="col-md-6">
            <div style={cardStyle}>
              <h3
                style={{
                  textAlign: "center",
                  backgroundColor: "#0d6efd",
                  color: "#fff",
                  padding: "12px",
                  borderRadius: "10px",
                }}
              >
                Get In Touch
              </h3>

              <p className="mt-3" style={contactText}>
                For any queries or information about our products, feel free to
                reach out anytime. We're available 24/7 to assist you!
              </p>

              <div className="mt-4">
                <p style={contactText}>
                  <BiMailSend style={iconStyle} />
                  <strong>Email:</strong> vinayyenumula9@gmail.com
                </p>
                <p style={contactText}>
                  <BiPhoneCall style={iconStyle} />
                  <strong>Call:</strong> 7337300775
                </p>
                <p style={contactText}>
                  <BiLogoWhatsapp style={iconStyle} />
                  <strong>WhatsApp:</strong> 7337300775
                </p>
                <p style={contactText}>
                  <BiMap style={iconStyle} />
                  <strong>Address:</strong> SVCET college Chittor
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
