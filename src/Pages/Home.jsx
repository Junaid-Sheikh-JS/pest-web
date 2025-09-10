// import React from 'react'

// function Home() {
//   return (
//     <>
//     <h1 className='bg-red-600'>Home</h1>
//     </>
//   )
// }

// export default Home


import React from 'react';
import CP from '../Components/CommonPests'
import Hero from '../Components/Hero'
import LatestNews from '../Components/LatestNews';
import Card from '../Components/Cards'
import Testimonial from '../Components/Testimonials';
import RodentCare from '../Components/Rodent';
import Carousel from '../Components/Carusel';
import Guarantee from '../Components/Gurarantee';
import CountUpAnimation from '../Components/CountUpAnimation';

function CommonPests({ yourNewsDataArray }) {
  return (
    <>
      <div className=''>
        <Hero />
        <RodentCare />
        <Card />
        <CP />
        <Guarantee />
        <Testimonial />
        {/* <Carousel /> */}
        <CountUpAnimation/>
        <LatestNews newsData={yourNewsDataArray} />

      </div>

    </>
  );
}

export default CommonPests;