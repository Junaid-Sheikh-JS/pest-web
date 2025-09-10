import React from 'react'
import Btn from './Btn'

const NewsCard = ({ title, text, date, image, description, link }) => {
    return (
        <div className="w-full p-4" >
            <div className=" rounded-2xl relative overflow-hidden shadow-2xl" style={{
            background: 'linear-gradient(45deg, #1b9a00, transparent)'
        }}>
                <img className="w-full relative" src={image} alt={title} />
                <div className="text">
                    <span className='absolute top-0 bg-[var(--primary)] cursor-pointer text-[var(--white)] m-2 px-2 py-1 rounded-2xl'> {text} </span>
                </div>
                <div className="p-6">
                    <div className="text-gray-900 font-bold text-xl mb-2">{title}</div>
                    <p className="text-gray-700 text-base mb-4">{description}</p>
                    {/* <a href={link} className="inline-block bg-[var(--primary)] text-white hover:bg-[var(--hover)] text-white font-bold py-2 px-4 rounded-2xl focus:outline-none focus-shadow-outline">
                        Read More
                    </a> */}
                    <Btn val="Read More..." />
                </div>
            </div>
        </div>
    );
};

export default NewsCard
