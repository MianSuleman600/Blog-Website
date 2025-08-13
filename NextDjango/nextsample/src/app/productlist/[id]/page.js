"use client"; // Ensure this is a client component

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

function BlogDetail({ params }) {
    const { id } = params; // Get the id from the dynamic route
    const [post, setPost] = useState(null);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/posts/${id}/`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
                        'Content-Type': 'application/json',
                    },
                });
                if (!response.ok) {
                    throw new Error(`Error fetching post: ${response.statusText}`);
                }
                const postData = await response.json();
                console.log("postData", postData);
                setPost(postData);
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    useEffect(() => {
        const handleCommentSubmit = async () => {
            if (newComment.trim() === '') return;

            const token = localStorage.getItem('accessToken'); // Retrieve token from localStorage

            if (!token) {
                alert('You must be logged in to comment.');
                router.push('/login');
                return;
            }

            try {
                // Send the new comment to the backend
                const response = await fetch(`http://127.0.0.1:8000/api/posts/${id}/`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        new_comments: [{ content: newComment, author: post.author, post: parseInt(id) }]
                    }),
                });

                if (response.ok) {
                    const updatedPost = await response.json();
                    console.log('Comment posted successfully:', updatedPost);
                    setPost(updatedPost);
                    setNewComment(''); // Clear the input field
                } else {
                    const errorText = await response.text();
                    console.error('Failed to post comment:', errorText);
                    alert('Failed to post comment: ' + errorText); // Notify user
                }
            } catch (error) {
                console.error('Error posting comment:', error);
                alert('Error posting comment. Please try again later.'); // Notify user
            }
        };

        if (newComment.trim() !== '') {
            handleCommentSubmit();
        }
    }, [newComment]); // Only trigger when newComment changes

    const handleCommentChange = (e) => {
        setNewComment(e.target.value);
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        // Trigger useEffect for comment submission by setting newComment
        setNewComment(newComment);
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <div className="p-4 w-3/4 flex mt-14 justify-center flex-col mx-auto">
            <h1 className="text-4xl font-bold">{post.title}</h1>
            {post.image && <img src={post.image} alt={post.title} className="w-full h-100 object-cover mt-4 mb-4 rounded" />}
            <div className="text-lg" dangerouslySetInnerHTML={{ __html: post.content }}></div>
            <div className="text-sm text-gray-600 mt-4">
                <p><strong>Author:</strong> {post.author}</p>
                <p><strong>Date:</strong> {new Date(post.created_at).toLocaleDateString()}</p>
            </div>

            <div className="mt-6">
                <h2 className="text-2xl font-semibold">Comments</h2>
                <div>
                    {post.comments && post.comments.length > 0 ? (
                        post.comments.map((comment, index) => (
                            <div key={index} className="border-b border-gray-300 py-2">
                                <p className="text-sm text-gray-800">{comment.content}</p>
                            </div>
                        ))
                    ) : (
                        <p>No comments yet.</p>
                    )}
                </div>

                <div className="mt-4">
                    <h3 className="text-xl font-semibold">Add a Comment</h3>
                    <form onSubmit={handleCommentSubmit} className="mt-2">
                        <textarea
                            value={newComment}
                            onChange={handleCommentChange}
                            rows="4"
                            className="w-full border border-gray-300 rounded-md p-2"
                            placeholder="Write your comment here..."
                            name='content'
                        />
                        <button
                            type="submit"
                            className="mt-2 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                            Post Comment
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default BlogDetail;
