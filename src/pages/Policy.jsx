import React from 'react';

const Policy = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center mb-12">🔒 Privacy Policy</h1>

      <div className="space-y-6 text-base leading-relaxed">
        <p>
          Your privacy is important to us. This policy explains how we collect, use, and protect your personal data when using our website and services.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">📋 What We Collect</h2>
          <p>
            We may collect your name, email, address, phone number, and payment information when you register or place an order.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">🔐 How We Use Your Data</h2>
          <p>
            Your data is used to process orders, provide customer service, and improve your experience. We do not sell your data to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">🛡️ Data Security</h2>
          <p>
            We use encryption and secure storage practices to protect your information against unauthorized access.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">👥 Third-Party Sharing</h2>
          <p>
            We may share necessary data with delivery services or payment processors to complete your order—nothing more.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">🍪 Cookies</h2>
          <p>
            We use cookies to improve website functionality and track user behavior anonymously. You can manage cookies via your browser.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">📃 Your Rights</h2>
          <p>
            You have the right to view, update, or delete your personal data at any time. Contact support to make a request.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Policy;
