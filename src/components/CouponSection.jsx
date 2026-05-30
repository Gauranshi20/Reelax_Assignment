import React, { useState } from 'react';
import './CouponSection.css';

const COUPONS = [
  {
    code: 'WELCOME20',
    discount: '20% off',
    description: '20% off on your first month',
    badge: 'Popular'
  },
  {
    code: 'ANNUAL50',
    discount: '50% off',
    description: '50% off on annual plans',
    badge: 'Best Value'
  }
];

export default function CouponSection({ selectedCoupon, onSelectCoupon }) {
  const [couponInput, setCouponInput] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleApplyTextCoupon = (e) => {
    e.preventDefault();
    const cleanInput = couponInput.trim().toUpperCase();

    if (!cleanInput) {
      setFeedback({ type: 'error', message: 'Please enter a coupon code' });
      return;
    }

    const foundCoupon = COUPONS.find(c => c.code === cleanInput);
    
    if (foundCoupon) {
      onSelectCoupon(cleanInput);
      setFeedback({ type: 'success', message: `Coupon "${cleanInput}" applied successfully!` });
      setCouponInput('');
    } else {
      setFeedback({ type: 'error', message: 'Invalid coupon code. Try WELCOME20 or ANNUAL50.' });
    }
  };

  const handleCardClick = (code) => {
    onSelectCoupon(code === selectedCoupon ? null : code); // toggle select
    setFeedback({ type: '', message: '' }); // Clear feedback on manual toggle
  };

  return (
    <div className="coupon-card-wrapper">
      <h3 className="coupon-section-title">Apply Coupon</h3>

      {/* Text input form */}
      <form onSubmit={handleApplyTextCoupon} className="coupon-input-form">
        <div className="coupon-input-wrapper">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponInput}
            onChange={(e) => {
              setCouponInput(e.target.value);
              if (feedback.message) setFeedback({ type: '', message: '' });
            }}
            className={feedback.type === 'error' ? 'error-input' : ''}
          />
          <button type="submit" className="btn-apply-coupon">
            Apply
          </button>
        </div>
        
        {feedback.message && (
          <span className={`coupon-feedback ${feedback.type === 'error' ? 'text-error' : 'text-success'}`}>
            {feedback.message}
          </span>
        )}
      </form>

      {/* Predefined Coupon Cards */}
      <div className="coupon-options">
        {COUPONS.map((coupon) => {
          const isSelected = selectedCoupon === coupon.code;
          return (
            <div 
              key={coupon.code}
              className={`coupon-option-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleCardClick(coupon.code)}
            >
              <div className="coupon-card-radio">
                <input
                  type="radio"
                  name="coupon-radio"
                  id={`radio-${coupon.code}`}
                  checked={isSelected}
                  readOnly
                />
                <span className="custom-radio"></span>
              </div>
              
              <div className="coupon-card-details">
                <div className="coupon-code-row">
                  <span className="coupon-code-badge">{coupon.code}</span>
                  {coupon.badge && <span className="coupon-meta-badge">{coupon.badge}</span>}
                </div>
                <div className="coupon-discount-text">{coupon.discount}</div>
                <div className="coupon-description-text">{coupon.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
