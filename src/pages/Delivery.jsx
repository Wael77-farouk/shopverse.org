import React from 'react';

const Delivery = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center mb-12">🚚 Delivery Policy</h1>

      <div className="space-y-6 text-base leading-relaxed">
        <p>
          We aim to deliver your orders quickly and efficiently. All orders are processed within <strong>1–2 business days</strong>.
          Orders placed on weekends or holidays will be processed the next working day.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">📦 Estimated Delivery Times</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Cairo & Giza:</strong> 1–3 business days</li>
            <li><strong>Other Governorates:</strong> 3–5 business days</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">💵 Shipping Fees</h2>
          <p>
            - Free delivery on orders over <strong>EGP 500</strong>.<br />
            - A flat shipping fee of <strong>EGP 50</strong> applies to orders below this amount.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">🚛 Delivery Areas</h2>
          <p>
            We deliver across all cities in Egypt. If your area isn't listed at checkout, please reach out to customer support.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">📨 Order Tracking</h2>
          <p>
            After shipping, a tracking number will be sent via email or SMS to help you monitor your shipment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
