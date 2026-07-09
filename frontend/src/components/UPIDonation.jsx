import React, { useState, useRef, useEffect } from 'react';
import { ethers } from 'ethers';
import QRCode from 'qrcode';

const UPIDonation = ({ campaignId, campaignTitle, onDonationRecorded }) => {
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);
  const [upiId, setUpiId] = useState('crowdfunding@upi'); // Default UPI ID
  const [isRecording, setIsRecording] = useState(false);
  const [qrCodeDataURL, setQrCodeDataURL] = useState('');
  const fileInputRef = useRef(null);

  const generateUPILink = () => {
    if (!donationAmount) return '';
    const amount = parseFloat(donationAmount);
    const upiLink = `upi://pay?pa=${upiId}&pn=Crowdfunding&am=${amount}&cu=INR&tn=Donation for ${campaignTitle}&tr=${Date.now()}`;
    return upiLink;
  };

  // Generate QR code when UPI link changes
  useEffect(() => {
    const generateQRCode = async () => {
      if (donationAmount && showQRCode) {
        try {
          const upiLink = generateUPILink();
          const qrDataURL = await QRCode.toDataURL(upiLink, {
            width: 256,
            margin: 2,
            color: {
              dark: '#000000',
              light: '#FFFFFF'
            }
          });
          setQrCodeDataURL(qrDataURL);
        } catch (error) {
          console.error('Error generating QR code:', error);
        }
      }
    };

    generateQRCode();
  }, [donationAmount, showQRCode, upiId, campaignTitle]);

  const handleUPIDonation = () => {
    setShowUPIModal(true);
    setShowQRCode(false); // Start with amount input, not QR code
  };

  const handleCloseModal = () => {
    setShowUPIModal(false);
    setShowQRCode(false);
    // Reset form when closing
    setDonationAmount('');
    setDonorName('');
    setDonorEmail('');
    setDonorPhone('');
    setQrCodeDataURL('');
  };

  const handleGeneratePayment = () => {
    if (!donationAmount || parseFloat(donationAmount) <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }
    setShowQRCode(true);
  };

  const handlePaymentConfirmation = async () => {
    if (!donorName || !donorEmail) {
      alert('Please fill in your details for donation record');
      return;
    }

    setIsRecording(true);
    
    try {
      // Record the donation (this could be sent to a backend API)
      const donationRecord = {
        campaignId,
        campaignTitle,
        amount: donationAmount,
        donorName,
        donorEmail,
        donorPhone,
        paymentMethod: 'UPI',
        timestamp: new Date().toISOString(),
        status: 'confirmed'
      };

      // Store in localStorage for now (in a real app, this would go to a backend)
      const existingDonations = JSON.parse(localStorage.getItem('upiDonations') || '[]');
      existingDonations.push(donationRecord);
      localStorage.setItem('upiDonations', JSON.stringify(existingDonations));

      // Call the callback to update parent component
      if (onDonationRecorded) {
        onDonationRecorded(donationRecord);
      }

      alert('✅ UPI donation recorded successfully!');
      
      // Reset form and close modal
      handleCloseModal();
      
    } catch (error) {
      console.error('Error recording donation:', error);
      alert('❌ Failed to record donation. Please try again.');
    } finally {
      setIsRecording(false);
    }
  };

  const handleQRCodeScan = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // In a real implementation, you would process the QR code image here
      // For now, we'll just show a success message
      alert('QR Code scanned! Please proceed with payment confirmation.');
    }
  };

  const copyUPILink = () => {
    const upiLink = generateUPILink();
    navigator.clipboard.writeText(upiLink);
    alert('UPI link copied to clipboard!');
  };

  return (
    <>
      {/* UPI Donation Button */}
      <button
        onClick={handleUPIDonation}
        className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-300 hover:to-green-500 px-4 py-3 rounded-lg font-bold shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105 text-white flex items-center gap-2"
      >
        <span>💰</span>
        Donate via UPI
      </button>

      {/* UPI Donation Modal */}
      {showUPIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                UPI Donation
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>

            {/* Campaign Info */}
            <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>Campaign:</strong> {campaignTitle}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>Amount:</strong> ₹{donationAmount}
              </p>
            </div>

            {showQRCode ? (
              <div className="space-y-4">
                {/* Back Button */}
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setShowQRCode(false)}
                    className="text-blue-500 hover:text-blue-600 text-sm font-medium flex items-center gap-1"
                  >
                    ← Back to Amount
                  </button>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Amount: ₹{donationAmount}
                  </div>
                </div>

                {/* QR Code Display */}
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg inline-block border-2 border-gray-200">
                    {qrCodeDataURL ? (
                      <img 
                        src={qrCodeDataURL} 
                        alt="UPI Payment QR Code" 
                        className="w-48 h-48 rounded-lg"
                      />
                    ) : (
                      <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                        <div className="text-center">
                          <div className="text-4xl mb-2">📱</div>
                          <div className="text-sm">Generating QR Code...</div>
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                    Scan this QR code with any UPI app to make payment
                  </p>
                </div>

                {/* UPI Link */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Or use UPI Link:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={generateUPILink()}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-sm"
                    />
                    <button
                      onClick={copyUPILink}
                      className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* QR Code Upload */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Upload QR Code Screenshot (Optional):
                  </label>
                  <button
                    onClick={handleQRCodeScan}
                    className="w-full px-4 py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 transition-colors text-gray-600 dark:text-gray-300"
                  >
                    📷 Upload QR Screenshot
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                {/* Donor Information */}
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <h4 className="font-medium text-gray-800 dark:text-white">
                    Your Details (for donation record)
                  </h4>
                  
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Your Email *"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                    required
                  />
                  
                  <input
                    type="tel"
                    placeholder="Your Phone (Optional)"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handlePaymentConfirmation}
                    disabled={isRecording || !donorName || !donorEmail}
                    className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    {isRecording ? 'Recording...' : 'Confirm Payment'}
                  </button>
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enter Donation Amount
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter amount in ₹"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Minimum amount: ₹1
                  </p>
                </div>
                
                <button
                  onClick={handleGeneratePayment}
                  disabled={!donationAmount}
                  className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Generate UPI Payment
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default UPIDonation;
