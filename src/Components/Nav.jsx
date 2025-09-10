import React, { useState, useEffect } from 'react';
import Logo from '../assets/images/Logo.jpg'
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import Btn from './Btn';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= window.innerHeight) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <nav
            className={`py-3 px-6  sm:sticky top-0 transition-all duration-300 z-[501] ease-in-out transform
                 ${isSticky ? 'sm:bg-[var(--sticky-nav-bg)] sm:text-white sm:rounded-2xl sm:shadow-xl sm:mx-6 sm:translate-y-3 '
                    : 'sm:bg-[var(--secondary)] sm:text-white'
                }`} >
            <div className="mx-auto flex justify-between items-center">
                <div className="flex items-center justify-between w-full md:w-auto">
                    <div className="w-28">
                        <img src={Logo} className=" mix-blend-multiply" alt="Orkin Logo" />
                    </div>

                    <div className="hidden md:flex space-x-8">
                        <ul className="flex space-x-8 sm:pl-20">
                            <li>
                                <Link to="/residential" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/commercial" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to="/pest-library" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link to="/find-branch" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                                    News
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="md:hidden" onClick={toggleMenu}>
                        {isMenuOpen ? (
                            <FiX size={28} className="text-[var(--primary)] font-bold" />
                        ) : (
                            <FiMenu size={28} className="text-[var(--primary)] font-bold" />
                        )}
                    </div>
                </div>

                <div className="hidden md:flex space-x-4">
                    <div className="font-bold text-[var(--primary-text)] flex items-center">
                        Call 1-800-800-6754
                    </div>
                    <Btn val="Get a Free Estimate" />
                </div>
            </div>

            <div className={`${isMenuOpen ? 'block' : 'hidden'}`}>
                <ul className="space-y-4">
                    <li>
                        <Link to="/residential" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/commercial" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/pest-library" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                            Services
                        </Link>
                    </li>
                    <li>
                        <Link to="/find-branch" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                            Contact Us
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="font-semibold hover:text-[var(--primary-text)] hover:underline transition-all duration-300">
                            News
                        </Link>
                    </li>
                </ul>

                <div className="font-bold text-center py-4">
                    Call 1-800-800-6754
                </div>
                <div className="text-center">
                    <button className="px-4 py-2 rounded-3xl bg-[var(--danger-text)] text-[var(--primary-bg)] hover:bg-[var(--hover-danger-text)] transition-all duration-300">
                        Get a Free Estimate
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
