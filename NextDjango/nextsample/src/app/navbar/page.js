"use client"; // Necessary for client-side interactivity

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // Check if the accessToken is present in localStorage
        const token = localStorage.getItem('accessToken');
        setIsLoggedIn(!!token); // Set isLoggedIn to true if token exists
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navigateTo = (path) => {
        setIsOpen(false); // Close the menu after navigation
        router.push(path);
    };

    const handleLogout = () => {
        // Clear tokens from localStorage
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');

        // Redirect to the login page
        router.push('/login');
        setIsLoggedIn(false); // Set isLoggedIn to false on logout
    };

    return (
        <nav className="bg-gray-800 text-white fixed w-full top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                <div className="flex-shrink-0">
                    <a href="/" className="text-2xl font-bold">My Blog</a>
                </div>
                <div className="hidden md:flex space-x-8 items-center">
                    {isLoggedIn ? (
                        <>
                            
                            <Link href="/about" className="hover:text-red-500">About</Link>
                            <Link href="/productlist" className="hover:text-red-500">Blogs</Link>
                            <Link href="/contact" className="hover:text-red-500">Contact</Link>
                            {/* Logout button */}
                            <button onClick={handleLogout} className="ml-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/" className="hover:text-red-500">Home</Link>
                            <Link href="/login" className="hover:text-red-500">Login</Link>
                            <Link href="/signup" className="hover:text-red-500">Signup</Link>
                        </>
                    )}
                </div>
                <div className="md:hidden flex items-center">
                    <button onClick={toggleMenu} className="focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden flex flex-col space-y-2 px-4 pt-2 pb-4 bg-gray-800">
                    {isLoggedIn ? (
                        <>
                            <a onClick={() => navigateTo('/')} className="hover:text-red-500 cursor-pointer">Home</a>
                            <a onClick={() => navigateTo('/about')} className="hover:text-red-500 cursor-pointer">About</a>
                            <a onClick={() => navigateTo('/productlist')} className="hover:text-red-500 cursor-pointer">Blogs</a>
                            <a onClick={() => navigateTo('/contact')} className="hover:text-red-500 cursor-pointer">Contact</a>
                            {/* Logout button in mobile view */}
                            <a onClick={handleLogout} className="hover:text-red-500 cursor-pointer">Logout</a>
                        </>
                    ) : (
                        <>
                            <a onClick={() => navigateTo('/login')} className="hover:text-red-500 cursor-pointer">Login</a>
                            <a onClick={() => navigateTo('/signup')} className="hover:text-red-500 cursor-pointer">Signup</a>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}
