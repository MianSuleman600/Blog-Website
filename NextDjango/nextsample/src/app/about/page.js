// src/pages/About.js

"use client"; // Ensure this is at the top of the file

import React from 'react';

function About() {
    return (
        <div className="container mx-auto p-6 h-screen flex justify-center items-center flex-col">
            <h1 className="text-3xl font-bold mb-4">About Us</h1>
            <p className="text-lg mb-4">
                Welcome to our blog! We are dedicated to bringing you the latest insights and updates on various topics.
                Our team consists of passionate writers and industry experts who are committed to delivering high-quality content.
                Thank you for visiting, and we hope you find our blog informative and engaging.
            </p>
            <p className="text-lg">
                If you have any questions or feedback, feel free to <a href="/contact" className="text-blue-500 hover:underline">contact us</a>.
            </p>
        </div>
    );
}

export default About;
