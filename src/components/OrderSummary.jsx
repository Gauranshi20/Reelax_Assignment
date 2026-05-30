import React from 'react';
import './OrderSummary.css';

export default function OrderSummary() {
  return (
    <div className="order-summary-card">
      <div className="summary-header">
        <h2 className="summary-title">Order Summary</h2>
        <span className="plan-badge">Active</span>
      </div>

      <div className="plan-info">
        <div className="plan-details">
          <div className="plan-name-row">
            <span className="plan-label">Selected Plan</span>
            <h3 className="plan-name">Startup Plan</h3>
          </div>
          <div className="plan-price-row">
            <span className="price-amount">₹4,999</span>
            <span className="price-period">/month</span>
          </div>
        </div>

        <div className="plan-features">
          <div className="feature-item">
            <svg className="feature-check-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>5,000 credits/mo. included</span>
          </div>
          <div className="feature-item">
            <svg className="feature-check-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Access to all basic database tools</span>
          </div>
          <div className="feature-item">
            <svg className="feature-check-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Email and chat support response in 24h</span>
          </div>
        </div>
      </div>

      <button className="btn-upgrade-plan">
        <span>Upgrade to Growth Plan</span>
        <svg className="arrow-right-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}
