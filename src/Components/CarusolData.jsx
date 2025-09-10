import React from 'react';
import Carousel from './Carousel';

const CarouselData = () => {
  const cardsData = [
    {
      title: 'New York',
      content: 'New York city',
      image: './assets/imgs/neig1.jpg',
    },
    {
      title: 'The Hamptons',
      content: 'The Hamptons City',
      image: './assets/imgs/neig2.jpg',
    },
    {
      title: 'South Florida',
      content: 'South Florida City',
      image: './assets/imgs/neig3.jpg',
    },
    {
      title: 'Greater Boston',
      content: 'Greater Boston City',
      image: './assets/imgs/neig4.jpg',
    },
    {
      title: 'Southern California',
      content: 'Southern California City',
      image: './assets/imgs/neig5.jpg',
    },
    {
      title: 'DC, Maryland, & Virginia',
      content: 'DC, Maryland, & Virginia City',
      image: './assets/imgs/neig6.jpg',
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">
        Our Featured Locations
      </h2>
      <Carousel cards={cardsData} />
    </div>
  );
};

export default CarouselData;
