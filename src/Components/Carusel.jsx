import React, { useState, useEffect } from 'react';

const Carousel = ({ cards }) => {
  // Use a fallback empty array if cards is undefined
  const safeCards = Array.isArray(cards) ? cards : [];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Only set up the interval if there are cards
    if (safeCards.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % safeCards.length);
      }, 5000); // 5 seconds delay for image change
      return () => clearInterval(interval); // Clear the interval on cleanup
    }
  }, [safeCards.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % safeCards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? safeCards.length - 1 : prevIndex - 1
    );
  };

  // Get the current card to display
  const displayCards = [safeCards[currentIndex]];

  return (
    <div className="relative mx-4 ">
      <div className="flex overflow-hidden">
        {/* Ensure displayCards has a valid card before accessing its properties */}
        {displayCards.map((card, index) =>
          card ? (
            <div
              key={index}
              className="w-full  bg-white shadow-xl rounded-lg transform transition-all duration-500 ease-in-out scale-105"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full  object-cover rounded-md mb-6"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.content}</p>
            </div>
          ) : (
            <div key={index}>No image available</div> // Fallback message
          )
        )}
      </div>

      {/* Next/Prev controls */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-[var(--primary-bg)] text-red-700 font-extralight text-xl p-4 rounded-full shadow-lg opacity-80 hover:opacity-100 transition-all"
      >
        &lt;
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 -right-6 transform -translate-y-1/2 bg-[var(--primary-bg)] text-red-700 font-extralight text-xl p-4 rounded-full shadow-lg opacity-80 hover:opacity-100 transition-all"
      >
        &gt;
      </button>
    </div>
  );
};

export default Carousel;
