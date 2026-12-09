
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import API_URL from '../config/api';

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
                    `${API_URL}/blogs/${id}`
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

    return (
        <div className="app-container">
            <Navbar />

            {loading && <p>Loading blog...</p>}

            {error && <p className="auth-error">{error}</p>}

            {!loading && !error && blog && (
                <article className="article-container">

                    <Link to="/home" className="back-link">
                        ← Back to Home
                    </Link>

                    <header className="article-header">
                        <span className="article-label">
                            BLOG ARTICLE
                        </span>

                        <h1 className="article-title">
                            {blog.title}
                        </h1>

                        <p className="article-author">
                            Written by <strong>{blog.author}</strong>
                        </p>
                    </header>

                    <div className="article-divider"></div>

                    <div className="article-content">
                        {blog.content}
                    </div>

                    <div className="article-footer">
                        <Link to="/home" className="back-link">
                            ← Back to all blogs
                        </Link>
                    </div>

                </article>
            )}
        </div>
    );
}

export default BlogDetails;
