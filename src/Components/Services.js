import React from 'react';
import { FiCheck, FiCpu, FiLayers } from 'react-icons/fi';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  layers: <FiLayers aria-hidden="true" />,
  cpu: <FiCpu aria-hidden="true" />,
};

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Services</span>
          <h2 className="section-title">Focused on two high-impact deliverables</h2>
          <p className="section-subtitle">
            Instead of spreading thin across everything, I specialize in shipping reliable
            full-stack web platforms and integrating practical AI capabilities into real products.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card">

              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__summary">{service.summary}</p>

              <ul className="service-card__list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <FiCheck className="service-card__check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="service-card__footer">
                <strong>Ideal for:</strong> {service.idealFor}
              </p>
            </article>
          ))}
        </div>

        <p className="services-note">
          Need a companion Chrome Extension or React Native interface alongside your web app? I have
          shipped both in production and can bundle them into a full-stack engagement.
        </p>
      </div>
    </section>
  );
};

export default Services;
