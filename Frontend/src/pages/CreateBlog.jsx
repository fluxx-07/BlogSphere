
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import API_URL from '../config/api';

function CreateBlog() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        content: ''
    });

    const [aiLoading, setAiLoading] = useState(false);
    const [aiSuggestion, setAiSuggestion] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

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
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    content: formData.content
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Failed to improve content'
                );
            }

            setAiSuggestion(data.improvedContent);

        } catch (err) {
            setError(err.message);
        } finally {
            setAiLoading(false);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(`${API_URL}/blogs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || 'Failed to create blog'
                );
            }

            navigate('/home');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="app-container">
            <Navbar />

            <div className="create-blog-container">

                <div className="create-blog-header">
                    <h1>Create a Blog</h1>
                    <p>
                        Share your thoughts, ideas and stories with the
                        BlogSphere community.
                    </p>
                </div>

                <form className="create-blog-form" onSubmit={handleSubmit}>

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
                            placeholder="Start writing your blog here..."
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
                                    onClick={() => {
                                        setFormData({
                                            ...formData,
                                            content: aiSuggestion
                                        });
                                        setAiSuggestion('');
                                    }}
                                >
                                    Accept Suggestion
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setAiSuggestion('')}
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    )}

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        type="submit"
                        className="publish-button"
                        disabled={loading}
                    >
                        {loading ? 'Publishing...' : 'Publish Blog'}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default CreateBlog;
