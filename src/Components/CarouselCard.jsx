import React from 'react';

const CarouselCard = ({ title, content, image }) => {
  return (
    <div className="w-1/3 p-4 bg-white shadow-xl rounded-lg transform transition-all duration-500 ease-in-out hover:scale-105">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover rounded-md mb-6"
      />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{content}</p>
    </div>
  );
};

export default CarouselCard;
