
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import API_URL from '../config/api';

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        content: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const [aiLoading, setAiLoading] = useState(false);
    const [aiSuggestion, setAiSuggestion] = useState('');

    // Fetch existing blog
    useEffect(() => {
        async function fetchBlog() {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(`${API_URL}/blogs/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Failed to fetch blog');
                }

                const blog = data.blog || data;

                setFormData({
                    title: blog.title || '',
                    author: blog.author || '',
                    content: blog.content || ''
                });

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchBlog();
    }, [id]);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    // Update blog
    async function handleSubmit(e) {
        e.preventDefault();

        setSaving(true);
        setError('');

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(`${API_URL}/blogs/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to update blog');
            }

            navigate('/home');

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    // Gemini AI improvement
    async function handleImprove() {
        if (!formData.content.trim()) {
            setError('Please write some content first');
            return;
        }

        setAiLoading(true);
        setError('');
        setAiSuggestion('');

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(`${API_URL}/ai/improve`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    content: formData.content
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'AI improvement failed');
            }

            setAiSuggestion(data.improvedContent);

        } catch (err) {
            setError(err.message);
        } finally {
            setAiLoading(false);
        }
    }

    function handleAcceptSuggestion() {
        setFormData({
            ...formData,
            content: aiSuggestion
        });

        setAiSuggestion('');
    }

    function handleRejectSuggestion() {
        setAiSuggestion('');
    }

    return (
        <div className="app-container">
            <Navbar />

            {loading ? (
                <p>Loading blog...</p>
            ) : error && !formData.title && !formData.content ? (
                <p className="auth-error">{error}</p>
            ) : (
                <div className="create-blog-container">

                    <div className="create-blog-header">
                        <h1>Edit Blog</h1>
                        <p>
                            Make changes to your story and keep it up to date.
                        </p>
                    </div>

                    <form
                        className="create-blog-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="create-blog-field">
                            <label htmlFor="title">Blog Title</label>
                            <input
                                id="title"
                                type="text"
                                name="title"
                                placeholder="Give your blog a title..."
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="create-blog-field">
                            <label htmlFor="author">Author Name</label>
                            <input
                                id="author"
                                type="text"
                                name="author"
                                placeholder="Enter author name..."
                                value={formData.author}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="create-blog-field">
                            <label htmlFor="content">Your Content</label>
                            <textarea
                                id="content"
                                name="content"
                                placeholder="Write your blog..."
                                value={formData.content}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="ai-section">
                            <div>
                                <h3>AI Writing Assistant</h3>
                                <p>
                                    Improve the clarity and quality of your writing.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="ai-button"
                                onClick={handleImprove}
                                disabled={aiLoading || !formData.content.trim()}
                            >
                                {aiLoading ? 'Improving...' : 'Improve with AI'}
                            </button>
                        </div>

                        {aiSuggestion && (
                            <div className="ai-suggestion">
                                <h3>AI Improved Version</h3>

                                <div className="ai-suggestion-content">
                                    {aiSuggestion}
                                </div>

                                <div className="ai-suggestion-actions">
                                    <button
                                        type="button"
                                        onClick={handleAcceptSuggestion}
                                    >
                                        Accept Suggestion
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleRejectSuggestion}
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                        )}

                        {error && (
                            <p className="auth-error">{error}</p>
                        )}

                        <button
                            type="submit"
                            className="publish-button"
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Update Blog'}
                        </button>

                    </form>
                </div>
            )}
        </div>
    );
}

export default EditBlog;
