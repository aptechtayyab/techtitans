import { useState } from "react";
import "./../css/feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    userType: "",
    rating: 0,
    comments: ""
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    switch (name) {
      case "name":
        setErrors({
          ...errors,
          name: /^[A-Za-z\s]{3,30}$/.test(value)
            ? ""
            : "Only letters (2-30 chars)"
        });
        break;
      case "email":
        setErrors({
          ...errors,
          email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
            ? ""
            : "Invalid email"
        });
        break;
      case "comments":
        setErrors({
          ...errors,
          comments: value.trim() ? "" : "Comments cannot be empty"
        });
        break;
      default:
        break;
    }
  };

  const handleStarClick = (star) => {
    setFormData({ ...formData, rating: star });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!/^[A-Za-z\s]{2,30}$/.test(formData.name)) valid = false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) valid = false;
    if (!formData.comments.trim()) valid = false;
    if (!formData.rating) valid = false;

    if (valid) {
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        userType: "",
        rating: 0,
        comments: ""
      });
      setErrors({});
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <>
    <div className="gallery-header">Feedback</div>
    <div className="feedback-wrapper">
      <div className="feedback-card">
        <div className="feedback-visual">
          <img src="/images/academic/8.jpg" alt="Feedback illustration" />
        </div>

        <div className="feedback-form">
          <h2>We Value Your Feedback</h2>
          <p className="subtitle">Help us improve by sharing your thoughts ✨</p>

          {success && (
            <div className="success-msg">✅ Thank you for your feedback!</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="feedback-input">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              {errors.name && <small>{errors.name}</small>}
            </div>

            <div className="feedback-input">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {errors.email && <small>{errors.email}</small>}
            </div>

            <div className="feedback-input">
              <select
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                required
              >
                <option value="">Select User Type</option>
                <option value="Student">Student</option>
                <option value="Faculty">Faculty</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="feedback-input">
              <label>Rating:</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={formData.rating >= star ? "filled" : ""}
                    onClick={() => handleStarClick(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            <div className="feedback-input">
              <textarea
                name="comments"
                placeholder="Your comments..."
                rows="4"
                value={formData.comments}
                onChange={handleChange}
                required
              />
              {errors.comments && <small>{errors.comments}</small>}
            </div>

            <button type="submit">Submit Feedback</button>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}

export default Feedback;
