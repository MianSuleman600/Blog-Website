// src/components/Footer.js

"use client"; // Ensure this is at the top of the file

import React from 'react';
import './footer.css'; // Import your CSS file for custom styles if needed

function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-4">
            <div className="container mx-auto flex justify-between items-center">
                <div className="text-sm">
                    <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
                </div>
                <div className="text-sm">
                    <ul className="flex space-x-4">
                        <li><a href="/about" className="hover:text-gray-400">About</a></li>
                        <li><a href="/contact" className="hover:text-gray-400">Contact</a></li>
                        <li><a href="/privacy-policy" className="hover:text-gray-400">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
