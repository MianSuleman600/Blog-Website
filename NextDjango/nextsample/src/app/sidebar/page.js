"use client"; // Ensure this is at the top of the file

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './sidebar.css';

function Sidebar() {
    const [latestPosts, setLatestPosts] = useState([]);
    const router = useRouter();

    // Function to fetch the latest posts from the API
    const fetchLatestPosts = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/api/posts/?limit=5'); // Adjust the API endpoint as needed
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setLatestPosts(data);
        } catch (error) {
            console.error('Error fetching latest posts:', error);
            setLatestPosts([]); // Optionally handle errors by setting an empty array
        }
    };

    useEffect(() => {
        // Fetch posts initially
        fetchLatestPosts();
        
        // Set up polling to refetch data every 60 seconds
        const interval = setInterval(fetchLatestPosts, 60000); // 60,000 milliseconds = 60 seconds
        
        // Clean up interval on component unmount
        return () => clearInterval(interval);
    }, []); // The empty dependency array ensures this runs once on mount

    const handleReadMore = (id) => {
        router.push(`/productlist/${id}`);
    };

    return (
        <div className="sidebar p-4 border-l border-gray-300">
            <h2 className="font-bold text-xl mb-4">Latest Blogs</h2>
            <ul>
                {latestPosts.length > 0 ? (
                    latestPosts.map((post) => (
                        <li key={post.id} className="mb-4">
                            <div
                                className="cursor-pointer blogDetails p-2 hover:bg-gray-100 rounded-md"
                                onClick={() => handleReadMore(post.id)}
                            >
                                <h3 className="font-semibold text-lg">{post.title}</h3>
                                <p className="text-sm text-gray-600">{new Date(post.created_at).toLocaleDateString()}</p>
                            </div>
                        </li>
                    ))
                ) : (
                    <p className="text-gray-500">No recent blogs available.</p>
                )}
            </ul>
        </div>
    );
}

export default Sidebar;
