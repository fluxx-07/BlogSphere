
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import Navbar from '../components/Navbar';

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchBlog() {
            setLoading(true);
            setError('');

            try {
                const response = await fetch(
                    `https://blogsphere-backend-ckn4.onrender.com/blogs/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to fetch blog'
                    );
                }

                setBlog(data.blog || data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchBlog();
    }, [id]);

    if (loading) {
        return <p>Loading blog...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <Navbar />

            <h1>{blog.title}</h1>

            <p>Written by: {blog.author}</p>

            <p>{blog.content}</p>
        </div>
    );
}

export default BlogDetails;
