import React from 'react';
import GuaranteeImg from '../assets/images/orkin-residential.jpg'
// import GuaranteeIcon from '../assets/icons/satisfaction.svg'

const Guarantee = () => {
  return (
    <div className="flex flex-col md:flex-row items-center border border-slate-300"
    style={{
      background: 'linear-gradient(359deg, #55eb74, transparent)'
    }}
    >
      <div className="p-4 flex flex-col sm:w-1/2 justify-center items-center ">
        <img className='w-32' src="https://www.freeiconspng.com/uploads/warranty-icon-png-1.png" alt="" />
        <h2 className="text-3xl font-bold mb-4 pt-6">100% Satisfaction or Money Back Guarantee</h2>
        <p className="text-[var(--primary)] px-24 text-center">
          Resolving your pest problem is our #1 priority. If re-treatment is required,
          we'll provide immediate services at no extra cost. If your expectations are
          not met, we guarantee a full refund of your service payment.
        </p>
      </div>
      <div className="sm:w-1/2 px-4 border-1">
        <img
          src={GuaranteeImg}
          alt="A technician talking to a customer about pest control."
          className="w-full h-auto rounded-md"
        />
      </div>
    </div>
  );
};

export default Guarantee;