import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import BillingForm from '../components/BillingForm';
import OrderSummary from '../components/OrderSummary';
import WalletCard from '../components/WalletCard';
import CouponSection from '../components/CouponSection';
import PricingSummary from '../components/PricingSummary';
import './Checkout.css';

export default function Checkout() {
  // Page states
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20'); // WELCOME20 selected by default
  const [isWalletApplied, setIsWalletApplied] = useState(false);

  // Core pricing base
  const subtotal = 14999.00;

  // Calculate discounts
  let couponDiscount = 0;
  if (selectedCoupon === 'WELCOME20') {
    couponDiscount = subtotal * 0.20; // 20% off
  } else if (selectedCoupon === 'ANNUAL50') {
    couponDiscount = subtotal * 0.50; // 50% off
  }

  const walletDiscount = isWalletApplied ? 500.00 : 0;
  
  // Tax calculations: 18% GST on taxable base
  const taxableAmount = Math.max(0, subtotal - couponDiscount - walletDiscount);
  const tax = taxableAmount * 0.18;
  const total = taxableAmount + tax;

  const handleToggleWallet = () => {
    setIsWalletApplied(prev => !prev);
  };

  const handleSelectCoupon = (couponCode) => {
    setSelectedCoupon(couponCode);
  };

  const handleProceedToPayment = () => {
    alert(`Redirecting to secure payment gateway...\n\nAmount to pay: ₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);
  };

  return (
    <div className="checkout-page">
      <Navbar />
      
      <main className="checkout-main">
        <div className="checkout-container">
          {/* 2-Column Responsive Layout */}
          <div className="checkout-layout-grid">
            
            {/* Left Column: Billing Information Card */}
            <section className="checkout-left-column">
              <BillingForm />
            </section>

            {/* Right Column: Checkout widgets */}
            <section className="checkout-right-column">
              <OrderSummary />
              
              <WalletCard 
                isWalletApplied={isWalletApplied} 
                onToggleWallet={handleToggleWallet} 
              />
              
              <CouponSection 
                selectedCoupon={selectedCoupon} 
                onSelectCoupon={handleSelectCoupon} 
              />
              
              <PricingSummary 
                subtotal={subtotal}
                couponCode={selectedCoupon}
                couponDiscount={couponDiscount}
                walletDiscount={walletDiscount}
                tax={tax}
                total={total}
                onProceed={handleProceedToPayment}
              />
            </section>
            
          </div>
        </div>
      </main>
    </div>
  );
}
