import React from "react";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container section-content">
        <div className="section-header">
          <h2>Selected Work</h2>
          <p>Representative categories of projects managed through BEETLSL.</p>
        </div>
        <div className="cards-grid projects-grid">
          <article className="card project-card">
            <h3>Economic Zone &amp; Industrial Area Projects</h3>
            <p>
              Environmental and social studies, monitoring, and advisory support for special economic zones and large
              industrial clusters, including master plan-level environmental inputs and site-level assessments.
            </p>
            <p className="meta">
              <span>Role: Environmental Project Management &amp; Coordination</span>
            </p>
          </article>

          <article className="card project-card">
            <h3>Transport &amp; Infrastructure Projects</h3>
            <p>
              Support to road, bridge, and urban infrastructure projects on environmental screening, ESIA, ESMP
              implementation, and compliance with national standards and donor requirements.
            </p>
            <p className="meta">
              <span>Scope: ESIA, ESMP, Monitoring, OHS</span>
            </p>
          </article>

          <article className="card project-card">
            <h3>Industrial Environmental Compliance</h3>
            <p>
              Environmental compliance support to factories and industries, covering effluent management, emissions
              monitoring, and documentation for environmental clearances.
            </p>
            <p className="meta">
              <span>Focus: Testing, advisory, and regulatory documentation</span>
            </p>
          </article>

          <article className="card project-card">
            <h3>Solid Waste Management &amp; Facility Planning</h3>
            <p>
              Contribution to planning and assessment of integrated solid waste management systems, including
              collection, transfer, treatment, and disposal components for municipalities and industrial zones.
            </p>
            <p className="meta">
              <span>Components: Baseline, design inputs, environmental safeguards</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
