import React from 'react';

function Footer({ pestLibraryItems, residentialItems, commercialItems, aboutUsItems }) {
    return (

        <>
            <footer className="py-8" 
            style={{
                background: 'linear-gradient(5deg, #55ab5d, transparent)'
            }}>
                <div className="bg-[var(--primary)] text-white py-10 px-44 mx-14 rounded-2xl my-16">
                    <h1 className="text-4xl px-44 font-bold mb-4  text-center ">
                        Remove pests from your home, and stop them from coming back
                    </h1>
                    <p className="mb-6 text-center px-44 text-[var(--primary-text)] font-semibold">
                        We work hard to listen, understand and assess your unique situation. Request a free, no-obligation
                        estimate today for a customized pest program that fits your needs.
                    </p>
                    <div className="flex justify-center mb-4">
                        <button className="bg-white  font-bold  hover:-translate-y-1 scale-100 hover:scale-105 shadow-xl transition-all duration-300   hover:border hover:border-[var(--primary-text)] text-[var(--primary)] hover:text-[var(--primary-text)] px-8 py-3 rounded-3xl hover:bg-[var(--primary)] focus:outline-none focus:ring focus:ring-red-300">
                            Request a Free Home Estimate
                        </button>
                    </div>
                    <div className="flex justify-center">
                        <a className="text-[var(--primary-text)]" href="#" >
                            Learn More About Our Services
                        </a>
                    </div>
                </div>

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-1">
                            <h3 className="text-2xl font-extrabold border-b-2 border-[var(--primary)] pb-1  text-[var(--primary)] w-32">Pest Library</h3>
                            <ul className="mt-4">
                                {pestLibraryItems.map((item, index) => (
                                    <li key={index} className="text-[var(--primary-text)] hover:text-gray-800 my-6">{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-extrabold border-b-2 border-[var(--primary)] pb-1  text-[var(--primary)] w-44">PestResidential</h3>
                            <ul className="mt-4">
                                {residentialItems.map((item, index) => (
                                    <li key={index} className="text-[var(--primary-text)] hover:text-gray-800 my-4">{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-extrabold border-b-2 border-[var(--primary)] pb-1  text-[var(--primary)] w-44">PestCommercial</h3>
                            <ul className="mt-4">
                                {commercialItems.map((item, index) => (
                                    <li key={index} className="text-[var(--primary-text)] hover:text-gray-800 my-4">{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-extrabold border-b-2 border-[var(--primary)] pb-1  text-[var(--primary)] w-28">About Us</h3>
                            <ul className="mt-4">
                                {aboutUsItems.map((item, index) => (
                                    <li key={index} className="text-[var(--primary-text)] hover:text-gray-800 my-4">{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <hr className='shadow-2xl text-[var(--primary-text)]' />
                    <div className="mt-8 text-center"> 
                        <ul className='flex justify-center items-center gap-3 cursor-pointer'>
                            <li className='text-[var(--primary-text)] hover:text-[var(--primary)] hover:underline'>Terms </li>
                            <li className='text-[var(--primary-text)] hover:text-[var(--primary)] hover:underline'>Privacy </li>
                            <li className='text-[var(--primary-text)] hover:text-[var(--primary)] hover:underline'>Sitemap </li>
                            <li className='text-[var(--primary-text)] hover:text-[var(--primary)] hover:underline'>Policy </li>
                        </ul>
                        <p className="text-[var(--primary-text)]">© 2023 Orkin Canada <span className='pl-4'>Protected by reCAPTCHA</span></p>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
