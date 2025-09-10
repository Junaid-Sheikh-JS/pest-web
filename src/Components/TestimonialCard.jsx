// TestimonialCard.jsx
import React from 'react';
import { FaStar } from 'react-icons/fa';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-[var(--card)] p-6 rounded-2xl shadow-lg transform transition-transform hover:scale-105 duration-300">
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div>
        <p className="text-xl text-[var(--white)] italic">"{testimonial.testimonial}"</p>
        <div className="flex items-center mt-4">
          <span className="font-semibold text-[var(--primary-text)]">{testimonial.name}</span>
          {testimonial.location && (
            <span className="text-[var(--white)] ml-4">({testimonial.location})</span>
          )}
        </div>
        <div className="flex items-center mt-2">
          <FaStar className="text-[var(--primary-text)] mr-1" />
          <FaStar className="text-[var(--primary-text)] mr-1" />
          <FaStar className="text-[var(--primary-text)] mr-1" />
          <FaStar className="text-yellow-400 mr-1" />
          <FaStar className="text-yellow-400 mr-1" />
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
