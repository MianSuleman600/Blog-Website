"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './product.css';

import Sidebar from '../sidebar/page';

function BlogPosts() {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const fetchPosts = async () => {
            const token = localStorage.getItem('accessToken'); // Ensure the key matches the stored token

            if (!token) {
                setIsAuthenticated(false);
                router.push('/login'); // Redirect to login if token is not found
                return;
            }

            let response = await fetch('http://127.0.0.1:8000/api/posts/', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`, // Include the token in the headers
                    'Content-Type': 'application/json',
                }
            });

            if (response.ok) {
                let data = await response.json();
                setPosts(data);
                setIsAuthenticated(true);
            } else {
                // Handle errors (e.g., show a message or redirect to login)
                console.error('Failed to fetch posts:', response.statusText);
                setIsAuthenticated(false);
                router.push('/login'); // Redirect to login on failure
            }
            setIsLoading(false); // Set loading to false once the request completes
        };

        fetchPosts();
    }, [router]);

    const handleReadMore = (id) => {
        router.push(`/productlist/${id}`);
    };

    if (isLoading) {
        return <p>Loading...</p>; // Show loading message while fetching data
    }

    return (
        <div className="flex outerMain">
            <div className="main-content flex-1">
                <h1 className='bg-red-500 text-slate-300 h-12 items-center flex justify-center text-3xl'>
                    Blog Posts
                </h1>
                <div className="p-4">
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {posts.length > 0 ? (
                            posts.map((post) => (
                                <div key={post.id} className="flex-1 p-4 flex flex-col">
                                    <div className="image-div flex flex-col border border-gray-300 rounded-md shadow-lg bg-white h-full">
                                        {post.image && (
                                            <img src={post.image} alt={post.title} className='w-full h-40 object-cover rounded-t-md' />
                                        )}
                                        <div className='Title-text p-2 font-bold text-lg'>{post.title}</div>
                                        <div className='content-text p-2'>
                                            <div dangerouslySetInnerHTML={{ __html: post.content.slice(0, 100) + '...' }} />
                                        </div>
                                        <div className='author-name p-2 text-sm text-gray-600'>{post.author}</div>
                                        <div className='date-text p-2 text-sm text-gray-600'>{new Date(post.created_at).toLocaleDateString()}</div>
                                        <button
                                            onClick={() => handleReadMore(post.id)}
                                            className='p-2 mt-auto bg-blue-500 text-white rounded-b-md hover:bg-blue-600'
                                        >
                                            Read More
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No posts available.</p>
                        )}
                    </div>
                </div>
            </div>
            <Sidebar className=""/> {/* Include the Sidebar component */}
        </div>
    );
}

export default BlogPosts;
