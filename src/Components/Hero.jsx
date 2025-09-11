import React from 'react';
import { TiMessages } from "react-icons/ti";
import HeroBg from '../assets/images/hero-bg.jpg'

function Hero() {
    return (
        <section>
            {/* <div className='mx-5 bg-[var(--sticky-nav-bg)] h-[80vh] px-6'> */}
            <div className='bg-center h-[82vh]  relative  bg-cover' style={{ backgroundImage: `url(${HeroBg})` }}>
                <div className="hero-overlay  bg-[var(--secondary)] absolute top-0 left-0 w-full h-[82vh] z-[200] opacity-45"> </div>

                <div className="container flex  translate-y-40 translate-x-14 relative z-[400] text-white">
                    <div className="text-left">
                        <p className='text-2xl text-[var(--primary-text)] font-bold'>Protect what's yours</p>
                        <h1 className='font-extrabold text-6xl pt-6 pb-2'>
                            PEST CONTROLS <br />
                            DOWN TO A SCIENCE
                            <sup className='text-[var(--primary-text)]'>®</sup>
                        </h1>
                        <p className='font-base text-xl pt-3 text-[var(--primary-text)] font-medium'>Say goodbye to pests with PestGuard Solutions – your shield against unwanted invaders, today and tomorrow.</p>

                        {/* <form className='bg-white flex items-center gap-2 p-4 rounded-xl mt-10'>
                                <div className="" id="uw2eb00e1 w-1/3">
                                    <label htmlFor="res" className="cursor-pointer hover:underline border bg-transparent hover:text-[var(--hText)] text-[var(--text)] rounded-md p-3">
                                        Residential
                                        <input type="radio" className=' hidden' />
                                    </label>
                                    <label htmlFor="com" className='border cursor-pointer hover:underline bg-transparent hover:text-[var(--hText)] text-[var(--text)] rounded-md p-3'>
                                        Commercial
                                        <input type="radio" className=' hidden' />
                                    </label>
                                </div>

                                <div className='p-3  flex items-center border focus:border-blue-600 rounded-2xl w-2/3'>
                                    <input
                                        placeholder="Search for services, pests or advice"
                                        type="text"
                                        className="outline-none w-full rounded-l text-[var(--text)] font-semibold"
                                    />
                                    <button type="submit">
                                        <FiSearch size={24} className="text-[var(--danger-text)] cursor-pointer" />
                                    </button>
                                </div>
                            </form> */}
                    </div>
                </div>
            </div>

            <div className="flex justify-around z-[500] bottom-12 absolute px-14">
                <div className="bg-[var(--primary)] py-8 px-5 rounded-t-2xl text-white w-1/3">
                    <div className="flex items-center py-4 justify-center ">
                    <TiMessages className='text-6xl p-4 rounded-full bg-[#00000070]  text-[var(--primary-text)]' />
                        </div>
                    <h2 className="text-2xl font-bold mb-2">Visit our website</h2>
                    <p className="text-sm">Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p>
                </div>
                <div className="py-8 px-5 rounded-t-2xl text-white w-1/3">
                    <div className="flex items-center py-4 justify-center ">
                    <TiMessages className='text-6xl p-4 rounded-full bg-[#00000070]  text-[var(--primary-text)]' />
                        </div>
                    <h2 className="text-2xl font-bold mb-2">Visit our website</h2>
                    <p className="text-sm">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur</p>
                </div>
                <div className="border-t-2 border-x-2  py-8 px-5 rounded-t-2xl text-white w-1/3">
                    <div className="flex items-center py-4 justify-center ">
                    <TiMessages className='text-6xl p-4 rounded-full bg-[#00000070]  text-[var(--primary-text)]' />
                        </div>
                    <h2 className="text-2xl font-bold mb-2">Choose your package</h2>
                    <p className="text-sm">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
            </div>



            {/* </div> */}
        </section>
    );
}

export default Hero;















// import React from 'react';
// import { FiSearch } from 'react-icons/fi';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules'; // Correct import for Autoplay
// import 'swiper/css';
// import 'swiper/css/autoplay'; // Import autoplay styles

// // Importing background images
// import HeroBg1 from '../assets/images/hero-bg.jpg';
// import HeroBg2 from '../assets/images/hero-bg2.jpeg';
// import HeroBg3 from '../assets/images/hero-bg.jpg';

// function Hero() {
//   const images = [HeroBg1, HeroBg2, HeroBg3];

//   return (
//     <section>
//       <div className="mx-5 bg-[var(--sticky-nav-bg)] relative h-[80vh] px-6">
//         {/* Swiper Component for Background Carousel */}
//         <Swiper
//           spaceBetween={0}
//           slidesPerView={1}
//           loop={true}
//               autoplay={{
//                 delay: 3000, // Change background every 3 seconds
//                 disableOnInteraction: false,
//               }}
//           modules={[Autoplay]} // Add Autoplay module here
//           className="relative h-[82vh] rounded-b-2xl"
//           effect="fade" // Fade effect for smooth transitions
//         >
//           {images.map((image, index) => (
//             <SwiperSlide key={index}>
//               <div
//                 className="bg-center h-full w-full bg-cover relative transition-all duration-1000"
//                 style={{ backgroundImage: `url(${image})` }}
//               ></div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* Overlay and Content */}
//         <div className="hero-overlay rounded-b-2xl absolute bg-[var(--secondary)] top-0 left-0 w-full h-[82vh] z-[200] opacity-45"></div>

//         <div className="container flex justify-center translate-y-52 translate-x-14 relative z-[400] text-[var(--white)]">
//           <div className="text-center">
//             <h1 className="font-extrabold text-7xl">
//               PEST CONTROL <br />
//               DOWN TO A SCIENCE
//               <sup>®</sup>
//             </h1>
//             <p className="font-base text-xl pt-3">
//               Orkin Canada helps you remove unwanted pests… and stop them from coming back.
//             </p>

//             <form className="bg-white flex items-center gap-2 p-4 rounded-xl mt-10">
//               <div className="w-1/3">
//                 <label htmlFor="res" className="cursor-pointer hover:underline border bg-transparent hover:text-[var(--danger-text)] text-[var(--primary-text)] rounded-md p-3">
//                   Residential
//                   <input type="radio" className="hidden" />
//                 </label>
//                 <label htmlFor="com" className="border cursor-pointer hover:underline hover:text-[var(--danger-text)] text-[var(--primary-text)] p-3 rounded">
//                   Commercial
//                   <input type="radio" className="hidden" />
//                 </label>
//               </div>

//               <div className="p-3 text-[var(--danger-text)] flex items-center border focus:border-blue-600 rounded-2xl w-2/3">
//                 <input
//                   placeholder="Search for services, pests or advice"
//                   type="text"
//                   className="outline-none w-full rounded-l font-semibold"
//                 />
//                 <button type="submit">
//                   <FiSearch size={24} className="text-[var(--danger-text)] cursor-pointer" />
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;
