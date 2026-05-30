import React, { useState } from 'react';
import './BillingForm.css';

const STATE_CITY_DATA = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik'],
  'Delhi': ['New Delhi', 'Noida', 'Gurugram', 'Dwarka'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Hubli', 'Mangaluru'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi'],
  'West Bengal': ['Kolkata', 'Howrah', 'Darjeeling', 'Durgapur']
};

export default function BillingForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    gstNumber: '',
    panNumber: '',
    premiseNo: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pinCode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // If state changes, clear the city
    if (name === 'state') {
      setFormData(prev => ({
        ...prev,
        state: value,
        city: ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear specific error as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Clear save success message if they modify details
    if (saveSuccess) {
      setSaveSuccess(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.premiseNo.trim()) {
      newErrors.premiseNo = 'Premise/House number is required';
    }
    
    if (!formData.street.trim()) {
      newErrors.street = 'Street address is required';
    }
    
    if (!formData.state) {
      newErrors.state = 'Please select a state';
    }
    
    if (!formData.city) {
      newErrors.city = 'Please select a city';
    }
    
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = 'Pin code is required';
    } else if (!/^\d{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = 'Pin code must be exactly 6 digits';
    }

    // Optional fields format checks (GST & PAN format validation if entered)
    if (formData.gstNumber.trim() && !/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(formData.gstNumber.toUpperCase())) {
      newErrors.gstNumber = 'Invalid GST format (e.g., 22AAAAA0000A1Z5)';
    }

    if (formData.panNumber.trim() && !/^[A-Z]{5}\d{4}[A-Z]{1}$/.test(formData.panNumber.toUpperCase())) {
      newErrors.panNumber = 'Invalid PAN format (e.g., ABCDE1234F)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setSaveSuccess(false);
      
      // Mock API Save response delay
      setTimeout(() => {
        setIsSubmitting(false);
        setSaveSuccess(true);
        console.log('Saved billing details:', formData);
      }, 800);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to clear all entered details?')) {
      setFormData({
        companyName: '',
        email: '',
        gstNumber: '',
        panNumber: '',
        premiseNo: '',
        street: '',
        state: '',
        city: '',
        country: 'India',
        pinCode: ''
      });
      setErrors({});
      setSaveSuccess(false);
    }
  };

  return (
    <div className="billing-card">
      <div className="billing-header">
        <a href="#plans" className="back-link">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to plans
        </a>
        <h1 className="billing-title">Review your details</h1>
        <h2 className="billing-subtitle">Billing Information</h2>
      </div>

      <form className="billing-form" onSubmit={handleSave}>
        <div className="form-grid">
          {/* Company Name */}
          <div className="form-group col-span-2">
            <label htmlFor="companyName">Company Name <span className="required">*</span></label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="e.g., Acme Corporation"
              value={formData.companyName}
              onChange={handleInputChange}
              className={errors.companyName ? 'error-input' : ''}
            />
            {errors.companyName && <span className="error-message">{errors.companyName}</span>}
          </div>

          {/* Email */}
          <div className="form-group col-span-2">
            <label htmlFor="email">Email <span className="required">*</span></label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="billing@acme.com"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? 'error-input' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* GST Number */}
          <div className="form-group">
            <label htmlFor="gstNumber">GST Number <span className="optional">(Optional)</span></label>
            <input
              type="text"
              id="gstNumber"
              name="gstNumber"
              placeholder="22AAAAA0000A1Z5"
              value={formData.gstNumber}
              onChange={handleInputChange}
              className={errors.gstNumber ? 'error-input' : ''}
            />
            {errors.gstNumber && <span className="error-message">{errors.gstNumber}</span>}
          </div>

          {/* PAN Number */}
          <div className="form-group">
            <label htmlFor="panNumber">PAN Number <span className="optional">(Optional)</span></label>
            <input
              type="text"
              id="panNumber"
              name="panNumber"
              placeholder="ABCDE1234F"
              value={formData.panNumber}
              onChange={handleInputChange}
              className={errors.panNumber ? 'error-input' : ''}
            />
            {errors.panNumber && <span className="error-message">{errors.panNumber}</span>}
          </div>

          {/* Premise/House No. */}
          <div className="form-group">
            <label htmlFor="premiseNo">Premise/House no. <span className="required">*</span></label>
            <input
              type="text"
              id="premiseNo"
              name="premiseNo"
              placeholder="Flat 102, Building A"
              value={formData.premiseNo}
              onChange={handleInputChange}
              className={errors.premiseNo ? 'error-input' : ''}
            />
            {errors.premiseNo && <span className="error-message">{errors.premiseNo}</span>}
          </div>

          {/* Street */}
          <div className="form-group">
            <label htmlFor="street">Street <span className="required">*</span></label>
            <input
              type="text"
              id="street"
              name="street"
              placeholder="Main Street, Sector 4"
              value={formData.street}
              onChange={handleInputChange}
              className={errors.street ? 'error-input' : ''}
            />
            {errors.street && <span className="error-message">{errors.street}</span>}
          </div>

          {/* State */}
          <div className="form-group">
            <label htmlFor="state">State <span className="required">*</span></label>
            <div className="select-wrapper">
              <select
                id="state"
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                className={errors.state ? 'error-input' : ''}
              >
                <option value="">Select State</option>
                {Object.keys(STATE_CITY_DATA).map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            {errors.state && <span className="error-message">{errors.state}</span>}
          </div>

          {/* City */}
          <div className="form-group">
            <label htmlFor="city">City <span className="required">*</span></label>
            <div className="select-wrapper">
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                disabled={!formData.state}
                className={errors.city ? 'error-input' : ''}
              >
                <option value="">Select City</option>
                {formData.state && STATE_CITY_DATA[formData.state].map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            {errors.city && <span className="error-message">{errors.city}</span>}
          </div>

          {/* Country */}
          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              readOnly
              className="readonly-input"
            />
          </div>

          {/* Pin Code */}
          <div className="form-group">
            <label htmlFor="pinCode">Pin Code <span className="required">*</span></label>
            <input
              type="text"
              id="pinCode"
              name="pinCode"
              placeholder="400001"
              value={formData.pinCode}
              onChange={handleInputChange}
              className={errors.pinCode ? 'error-input' : ''}
            />
            {errors.pinCode && <span className="error-message">{errors.pinCode}</span>}
          </div>
        </div>

        {saveSuccess && (
          <div className="success-banner">
            <svg className="success-checkmark" viewBox="0 0 52 52">
              <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="success-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
            <span>Billing details saved successfully!</span>
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-cancel" 
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          
          <button 
            type="submit" 
            className="btn-save" 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="spinner"></span>
            ) : (
              'Save Details'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
