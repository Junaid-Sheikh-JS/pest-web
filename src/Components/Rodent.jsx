import React from 'react';
import Btn from './Btn'

function OrkinCard() {
    return (
        <>
            <div className='bg-center h-[82vh] mx-10 my-16 rounded-2xl bg-cover relative' style={{ backgroundImage: "url('https://www.orkincanada.ca/drive/uploads/2023/10/Rodent-Control-1600x530.jpg')" }}>
                <div className="hero-overlay rounded-2xl bg-[var(--secondary)] absolute top-0 left-0 w-full h-[82vh] z-[200] opacity-45"> </div>

                <div className="container flex justify-center items-center -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2  z-[400] text-white">
                    <center>
                        <img src="https://www.orkincanada.ca/drive/uploads/2021/10/Rodent-ControlLogo-e1633528339852.png" className='w-72 py-9 translate-x-[14%]' alt="" />
                        <div>
                            <h1 className='font-[900] text-3xl py-1'>
                                Let Orkin Canada Help You Keep Your Property Rodent-Free
                            </h1>
                            <p className='font-medium text-center text-[var(--primary-text)] text-lg py-3 space-x-6 px-96'> Using industry-leading technology and methods backed by science, Orkin Canada's professional rodent control program ensures your residential property is protected against rodents.</p>
                            {/* <button className='bg-[var(--danger-text)] px-4 py-3 my-6 font-bold rounded-2xl'>Learn More</button> */}
                            <Btn val="Learn More"/>
                        </div>
                    </center>
                </div>
            </div>
        </>
    );
}

export default OrkinCard;
