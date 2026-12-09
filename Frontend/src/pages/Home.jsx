
import { useState, useEffect } from 'react';

import Navbar from '../components/Navbar';
import BlogList from '../components/BlogList';
import API_URL from '../config/api';

function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;


    async function handleDeleteBlog(blogId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this blog?'
        );

        if (!confirmed) return;

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `${API_URL}/blogs/${blogId}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || 'Failed to delete blog'
                );
            }

            setBlogs(prevBlogs =>
                prevBlogs.filter(blog => blog._id !== blogId)
            );

        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        async function fetchBlogs() {
            setLoading(true);
            setError('');
            try {
                const response = await fetch(
                    `${API_URL}/blogs?page=${page}&limit=${limit}`
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch blogs');
                }

                const data = await response.json();
                setBlogs(data.blogs);
                setTotalPages(data.pagination.totalPages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, [page]);


    return (
        <div className="app-container">
            <Navbar />

            <div className="dashboard-welcome">
                <h1>Welcome to BlogSphere!</h1>
                <p>
                    Discover ideas, share your thoughts, and explore stories
                    from the community.
                </p>
            </div>

            {loading && <p>Loading blogs...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <BlogList
                    blogs={blogs}
                    onDelete={handleDeleteBlog}
                />
            )}

            {!loading && !error && (
                <div className="pagination">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        Previous
                    </button>

                    <span> Page {page} of {totalPages} </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default Home;
