import React from 'react';

function PestControl() {
  return (
    <div className="bg-red-500 text-white py-10 px-16">
      <h1 className="text-3xl font-bold mb-4">
        Remove pests from your home, and stop them from coming back
      </h1>
      <p className="mb-6">
        We work hard to listen, understand and assess your unique situation. Request a free, no-obligation
        estimate today for a customized pest program that fits your needs.
      </p>
      <div className="flex justify-center mb-4">
        <button className="bg-white text-red-500 px-8 py-3 rounded-md hover:bg-gray-200 focus:outline-none focus:ring focus:ring-red-300">
          Request a Free Home Estimate
        </button>
      </div>
      <div className="flex justify-center">
        <button className="bg-white text-red-500 px-8 py-3 rounded-md hover:bg-gray-200 focus:outline-none focus:ring focus:ring-red-300">
          Learn More About Our Services
        </button>
      </div>
    </div>
  );
}

export default PestControl;
