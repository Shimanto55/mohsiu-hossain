import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-kicker">Environmental Project Management Specialist</p>
          <h1>Mohsiu Hossain</h1>
          <p className="hero-subtitle">
            Manager at Bangladesh Environmental Engineering Training &amp; Lab Services Ltd. (BEETLSL),
            leading environmental project management, due diligence, and sustainable infrastructure delivery across Bangladesh.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Key Projects</a>
            <a href="#contact" className="btn btn-outline">Contact</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-frame">
            <img src="public/profile.png" alt="Mohsiu Hossain" />
          </div>
        </div>
      </div>
    </section>
  );
}
