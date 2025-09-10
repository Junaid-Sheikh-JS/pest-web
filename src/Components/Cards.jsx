// import React from 'react';
// import { IonContent, IonPage } from '@ionic/react';
// import Slider from 'react-slick';  // Import Slick Slider

// // Import Slick Carousel Styles
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const Card = () => {
//   // Slider settings
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,  // Show one slide at a time
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,  // Auto-play every 3 seconds
//   };

//   return (
//     <IonPage>
//       <IonContent>
//         <div className="flex h-[100vh]">
//           {/* Left Section - Text Content */}
//           <div className="w-1/2 bg-gray-800 flex flex-col justify-center items-center p-10">
//             <div className="text-white text-3xl font-bold mb-4">
//               How do we protect our customers from millions of pests each year?
//             </div>
//             <div className="text-white text-sm mb-4">
//               It's simple - we have over 120+ years of experience in Canada. Our certified pest control experts are equipped with the training and experience to help you get rid of pests at home or your workplace today - guaranteed.
//             </div>
//           </div>

//           {/* Right Section - Slick Slider Carousel */}
//           <div className="w-1/2">
//             <Slider {...settings} className="h-full">
//               <div>
//                 <h2>Slide 1</h2>
//                 {/* Replace with your actual image or content */}
//               </div>
//               <div>
//                 <h2>Slide 2</h2>
//                 {/* Replace with your actual image or content */}
//               </div>
//               <div>
//                 <h2>Slide 3</h2>
//                 {/* Replace with your actual image or content */}
//               </div>
//             </Slider>
//           </div>
//         </div>
//       </IonContent>
//     </IonPage>
//   );
// };

// export default Card;


import React from 'react';
import Carousel from './Carusel';
import Img1 from '../assets/images/image-1.jpg';
import Img2 from '../assets/images/image-2.jpg';
import Img3 from '../assets/images/image-3.jpg';

const Card = () => {
  // Define your cardsData correctly
  const cardsData = [
    {
      image: Img1,
    },
    {
      image: Img2,
    },
    {
      image: Img3,
    }
  ];

  return (
    <div className="flex h-full my-20 px-8">
      <div className="w-1/2">
        {/* Pass cardsData as a prop */}
        <Carousel cards={cardsData} />
      </div>
      <div className="w-1/2 bg-[var(--primary)] flex flex-col justify-center items-center p-10">
        <div className="text-white text-3xl font-bold mb-4">
          How do we protect our customers from millions of pests each year?
        </div>
        <div className="text-white text-sm mb-4">
          It's simple - we have over 120+ years of experience in Canada. Our certified pest control experts are equipped with the training and experience to help you get rid of pests at home or your workplace today - guaranteed.
        </div>
      </div>
    </div>
  );
};

export default Card;
