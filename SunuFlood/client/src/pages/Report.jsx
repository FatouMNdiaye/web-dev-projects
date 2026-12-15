import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest, getCurrentUser } from "../utils/api";
import "../styles/report.css";

function Report() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const [photoName, setPhotoName] = useState("No file selected.");
  const [photoError, setPhotoError] = useState("");
  const [photoData, setPhotoData] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // When the user chooses a photo, convert it to base64 text
  function handlePhoto(event) {
    const file = event.target.files[0];

    if (!file) {
      setPhotoName("No file selected.");
      setPhotoData("");
      setPhotoError("");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("The photo must not exceed 2 MB.");
      event.target.value = "";
      setPhotoName("No file selected.");
      setPhotoData("");
      return;
    }

    setPhotoError("");
    setPhotoName(file.name);

    // FileReader converts the image to a base64 string so we can store it
    const reader = new FileReader();
    reader.onload = function () {
      setPhotoData(reader.result);
    };
    reader.onerror = function () {
      setPhotoError("The photo could not be read. Please try again.");
      setPhotoData("");
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setError("");

    // If the user is not logged in, send them to login
    if (!currentUser) {
      navigate("/auth");
      return;
    }

    const form = event.target;
    const formData = new FormData(form);
    const details = formData.get("details");

    if (photoError) {
      setError("Please choose a valid photo.");
      return;
    }

    if (!details || details.trim().length < 10) {
      setError("Please write at least 10 characters in the description.");
      return;
    }

    // Build the report object to send to the backend
    const reportData = {
      place: formData.get("place"),
      landmark: formData.get("landmark"),
      severity: formData.get("severity"),
      date: formData.get("date"),
      time: formData.get("time"),
      description: details,
      name: formData.get("name"),
      contact: formData.get("contact"),
      photo: photoData,
    };

    setLoading(true);

    try {
      // Send the report to the backend API
      const data = await apiRequest("/api/reports", "POST", reportData);
      setSuccess(data.message + " It is now pending admin validation.");

      // Reset the form
      form.reset();
      setPhotoName("No file selected.");
      setPhotoData("");
      setPhotoError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="demo-bar">
        <div className="demo-inner">
          <strong>COMMUNITY REPORTING</strong>
          <span>
            Reports are saved in the database and reviewed by an administrator.
          </span>
        </div>
      </div>

      <main className="container">
        <div className="page-heading">
          <p className="eyebrow">COMMUNITY REPORTING</p>
          <h1>Report a Flood</h1>
          <p className="intro">
            Help your community by reporting a flood situation. Share the
            location and details so others can stay informed.
          </p>
        </div>

        <p className="form-note">Fields marked with * are required.</p>

        <div className="report-layout">
          <section className="form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h2>1. Location</h2>
                <label>Where is the flooding? *</label>
                <input
                  name="place"
                  type="text"
                  placeholder="Enter the affected area"
                  required
                />

                <label>Nearby landmark (optional)</label>
                <input
                  name="landmark"
                  type="text"
                  placeholder="Near a school or main road"
                />
              </div>

              <div className="form-section">
                <h2>2. Flood severity</h2>
                <p className="field-help">How serious is the situation?</p>

                <div className="severity-options">
                  <label className="sev">
                    <input type="radio" name="severity" value="Low" required />
                    <span>Low</span>
                    <small>Limited water accumulation</small>
                  </label>

                  <label className="sev">
                    <input type="radio" name="severity" value="Moderate" />
                    <span>Moderate</span>
                    <small>Water affecting movement</small>
                  </label>

                  <label className="sev">
                    <input type="radio" name="severity" value="High" />
                    <span>High</span>
                    <small>Serious flooding or danger</small>
                  </label>
                </div>
              </div>

              <div className="form-section">
                <h2>3. Date and time</h2>
                <div className="field-row">
                  <div className="field">
                    <label>Date *</label>
                    <input type="date" name="date" required />
                  </div>

                  <div className="field">
                    <label>Time *</label>
                    <input type="time" name="time" required />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>4. Description</h2>
                <label>Describe the situation *</label>
                <textarea
                  name="details"
                  rows="5"
                  minLength="10"
                  placeholder="Describe what happened and any visible risks..."
                  required
                />
              </div>

              <div className="form-section">
                <h2>5. Add a photo</h2>
                <label>Upload a photo (optional)</label>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhoto}
                />
                <p className="field-help">{photoName}</p>
                {photoError && <p className="error">{photoError}</p>}
                <p className="field-help">Maximum file size: 2 MB.</p>
              </div>

              <div className="form-section">
                <h2>6. Contact information</h2>
                <label>Your name (optional)</label>
                <input name="name" type="text" placeholder="Enter your name" />

                <label>Phone or email (optional)</label>
                <input
                  name="contact"
                  type="text"
                  placeholder="Enter your contact information"
                />
              </div>

              <div className="form-section">
                <h2>7. Confirmation</h2>

                <label className="check-label">
                  <input type="checkbox" required />
                  <span>I confirm that the information provided is accurate.</span>
                </label>

                <label className="check-label">
                  <input type="checkbox" required />
                  <span>
                    I understand that this is a student project for reporting
                    flood observations.
                  </span>
                </label>
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit report"}
              </button>

              {error && <p className="error">{error}</p>}
              {success && <p className="success">{success}</p>}
            </form>
          </section>

          <aside className="guidelines">
            <h2>Reporting Guidelines</h2>

            <div>
              <h3>Choose the correct location</h3>
              <p>Give the name of the affected area and a nearby landmark.</p>
            </div>

            <div>
              <h3>Add clear information</h3>
              <p>Describe the flooding and add a photo if possible.</p>
            </div>

            <div>
              <h3>Stay safe</h3>
              <p>Never put yourself in danger to take a photo or make a report.</p>
            </div>

            <div>
              <h3>Admin review</h3>
              <p>
                Your report will be reviewed by an admin before it appears on the
                public map.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

export default Report;
