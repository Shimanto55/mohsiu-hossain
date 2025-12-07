import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container section-content">
        <div className="section-header">
          <h2>Contact</h2>
          <p>For collaboration, consultancy, or project discussions.</p>
        </div>
        <div className="two-column contact-grid">
          <div>
            <p>
              If you would like to discuss potential projects, collaboration opportunities, or environmental consultancy
              support, you can reach out using the contact details below.
            </p>
            <ul className="contact-list">
              <li><strong>Name:</strong> Mohsiu Hossain</li>
              <li><strong>Current Role:</strong> Manager, BEETLSL</li>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:example@example.com">example@example.com</a>
              </li>
              <li>
                <strong>LinkedIn:</strong>{" "}
                <a href="#" target="_blank" rel="noreferrer">LinkedIn Profile</a>
              </li>
            </ul>
          </div>
          <div>
            <form
              className="contact-form"
              action="mailto:example@example.com"
              method="post"
              encType="text/plain"
            >
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input id="name" name="name" type="text" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input id="email" name="email" type="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required />
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
              <p className="form-note">This will open your default email application to send the message.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
