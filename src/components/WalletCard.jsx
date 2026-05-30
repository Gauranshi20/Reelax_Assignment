import React from 'react';
import './WalletCard.css';

export default function WalletCard({ isWalletApplied, onToggleWallet }) {
  return (
    <div className={`wallet-card ${isWalletApplied ? 'wallet-active' : ''}`}>
      <div className="wallet-icon-container">
        <svg className="wallet-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      </div>
      
      <div className="wallet-content">
        <div className="wallet-title-row">
          <span className="wallet-label">Wallet Balance</span>
          {isWalletApplied && <span className="applied-pill">Applied</span>}
        </div>
        <div className="wallet-balance">
          <span className="balance-symbol">₹</span>
          <span className="balance-value">500.00</span>
          <span className="balance-status">available</span>
        </div>
      </div>

      <button 
        type="button" 
        className={`btn-apply-wallet ${isWalletApplied ? 'wallet-applied' : ''}`}
        onClick={onToggleWallet}
      >
        {isWalletApplied ? 'Remove' : 'Apply'}
      </button>
    </div>
  );
}
