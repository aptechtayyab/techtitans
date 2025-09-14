import { useState } from "react";
import contactInfo from "../data/contact-info.json";
import "./../css/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      const filteredValue = value.replace(/[^A-Za-z\s]/g, "");
      setFormData({ ...formData, [name]: filteredValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (
      name.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      subject.trim() &&
      message.trim()
    ) {
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 4000);
    }
  };

  return (
    <>
    <div className="about-header">Contact Us</div>
      <div className="contact-wrapper">
        <div className="contact-card">
          <div className="contact-visual">
            <h2 className="creator-title">Creator Info</h2>
            <ul className="creator-info">
              {contactInfo.map((item, idx) => (
                <li key={idx} className="creator-item">
                  <span className="creator-type">{item.type}:</span>
                  <span className="creator-value">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-form">
            <h2>Contact Us</h2>
            <p className="subtitle">Reach out and we'll get back to you promptly.</p>

            {success && (
              <div className="success-msg">
                Your message has been sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="contact-input">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input">
                <textarea
                  name="message"
                  placeholder="Your message..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <div className="map-section">
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/d/u/0/embed?mid=1WH_hPb6b0dJJ3rx9Y_r338fwUwN-5NE&ehbc=2E312F&noprof=1"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
}

export default Contact;
