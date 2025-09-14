import { useParams } from "react-router-dom";
import { useState } from "react";
import eventsData from "../data/events.json";
import "../css/eventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const event = eventsData.find((e) => e.id.toString() === id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!event) return <h2 className="text-center mt-5">Event not found</h2>;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div className="event-details-container">
      <div className="event-info-card">
        <img
          src={event.image || "/College-event-3.webp"}
          alt={event.title}
          className="event-img"
        />
        <div className="event-text">
          <h2>{event.title}</h2>
          <p className="event-date">{event.date}</p>
          <p>{event.description}</p>
        </div>
      </div>

      <div className="registration-wrapper">
        <div className="registration-card">
          <h3>Register Now</h3>
          {submitted && <div className="success-msg">Successfully Registered!</div>}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[A-Za-z\s]*$/.test(value)) {
                  setFormData({ ...formData, name: value });
                }
              }}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setFormData({ ...formData, phone: value });
                }
              }}
              required
            />

            <button type="submit">Submit Registration</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
