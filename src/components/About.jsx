import React from "react";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container section-content">
        <div className="section-header">
          <h2>About</h2>
          <p>Manager, BEETLSL | Environmental Project Management Specialist</p>
        </div>
        <div className="two-column">
          <div>
            <p>
              I currently serve as the <strong>Manager of Bangladesh Environmental Engineering Training &amp; Lab Services Ltd. (BEETLSL)</strong>,
              an ISO/IEC 17025:2017 accredited environmental testing and consultancy company in Bangladesh.
            </p>
            <p>
              My work focuses on <strong>environmental project management</strong> across government, donor-funded, and private sector initiatives.
              I coordinate multidisciplinary teams for environmental and social impact assessments, environmental management plans, solid waste
              management planning, and laboratory-based environmental monitoring.
            </p>
            <p>
              Over the years, I have contributed to projects involving economic zones, transport and infrastructure development, industrial
              compliance, and integrated solid waste management, ensuring that complex engineering works remain aligned with environmental
              regulations and safeguard requirements.
            </p>
          </div>
          <div>
            <ul className="key-stats">
              <li>
                <span className="label">Current Role</span>
                <span className="value">Manager, BEETLSL</span>
              </li>
              <li>
                <span className="label">Core Domain</span>
                <span className="value">Environmental Project Management</span>
              </li>
              <li>
                <span className="label">Key Focus</span>
                <span className="value">ESIA, ESMP, ESMF, OHS, Solid Waste Management</span>
              </li>
              <li>
                <span className="label">Location</span>
                <span className="value">Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
