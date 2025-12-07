import React from "react";

export default function Expertise() {
  return (
    <section id="expertise" className="section section-alt">
      <div className="container section-content">
        <div className="section-header">
          <h2>Expertise</h2>
          <p>Environmental project management across planning, implementation, and compliance.</p>
        </div>
        <div className="cards-grid">
          <article className="card">
            <h3>Environmental Project Management</h3>
            <p>
              Planning and managing end-to-end environmental components of infrastructure and industrial projects,
              including work planning, progress tracking, and coordination with clients, contractors, and regulators.
            </p>
            <ul>
              <li>Project planning &amp; scheduling</li>
              <li>Stakeholder coordination</li>
              <li>Risk and issue tracking</li>
              <li>Reporting &amp; documentation</li>
            </ul>
          </article>

          <article className="card">
            <h3>Environmental &amp; Social Safeguards</h3>
            <p>
              Application of safeguard requirements for national and donor-funded projects, from screening to
              implementation-level monitoring.
            </p>
            <ul>
              <li>ESIA, ESMP, ESMF, ESCP</li>
              <li>Occupational Health &amp; Safety (OHS)</li>
              <li>Stakeholder engagement &amp; GRM</li>
              <li>Compliance monitoring &amp; reporting</li>
            </ul>
          </article>

          <article className="card">
            <h3>Laboratory &amp; Environmental Monitoring</h3>
            <p>
              Use of an accredited environmental testing laboratory for project decision-making and compliance.
            </p>
            <ul>
              <li>Water, air, noise, and soil analysis</li>
              <li>Sampling plan design</li>
              <li>Data interpretation for compliance</li>
              <li>Support for ECC and regulatory approvals</li>
            </ul>
          </article>

          <article className="card">
            <h3>Solid Waste Management &amp; Industrial Compliance</h3>
            <p>
              Support to integrated SWM systems and industrial environmental compliance, including ETP/STP assessments
              and operational improvement planning.
            </p>
            <ul>
              <li>Integrated SWM planning</li>
              <li>Waste audits &amp; facility design inputs</li>
              <li>ETP/STP performance review</li>
              <li>Environmental permitting support</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
