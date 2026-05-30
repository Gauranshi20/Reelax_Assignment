import React, { useState } from 'react';
import './PricingSummary.css';

export default function PricingSummary({ 
  subtotal, 
  couponCode, 
  couponDiscount, 
  walletDiscount, 
  tax, 
  total,
  onProceed
}) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProceed = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onProceed();
    }, 1500);
  };

  return (
    <div className="pricing-summary-card">
      <div className="pricing-rows">
        {/* Subtotal */}
        <div className="pricing-row">
          <span className="row-label">Subtotal</span>
          <span className="row-value">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        {/* Coupon Discount */}
        {couponDiscount > 0 && (
          <div className="pricing-row discount-row">
            <span className="row-label">
              Coupon Discount 
              <span className="applied-code-badge">{couponCode}</span>
            </span>
            <span className="row-value">-₹{couponDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        )}

        {/* Wallet Discount */}
        {walletDiscount > 0 && (
          <div className="pricing-row discount-row">
            <span className="row-label">Wallet Balance Applied</span>
            <span className="row-value">-₹{walletDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        )}

        {/* Tax */}
        <div className="pricing-row">
          <span className="row-label">Tax (18% GST)</span>
          <span className="row-value">₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        {/* Divider */}
        <div className="pricing-divider"></div>

        {/* Total Due */}
        <div className="pricing-row total-row">
          <div className="total-label-wrapper">
            <span className="total-label">Total Due Today</span>
            <span className="total-subtext">Secure & encrypted checkout</span>
          </div>
          <span className="total-value">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Checkout CTA */}
      <button 
        type="button" 
        className={`btn-proceed ${isProcessing ? 'processing' : ''}`}
        onClick={handleProceed}
        disabled={isProcessing}
      >
        {isProcessing ? (
          <>
            <span className="btn-spinner"></span>
            <span>Securing Payment...</span>
          </>
        ) : (
          <>
            <span>Proceed to Payment</span>
            <svg className="lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </>
        )}
      </button>
    </div>
  );
}
