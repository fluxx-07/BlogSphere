
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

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

            const response = await fetch(
                'https://blogsphere-backend-ckn4.onrender.com/ai/improve',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        content: formData.content
                    })
                }
            );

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

            const response = await fetch(
                'https://blogsphere-backend-ckn4.onrender.com/blogs',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || 'Failed to create blog'
                );
            }

            navigate('/');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <Navbar />

            <h1>Create a Blog</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    placeholder="Blog title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="author"
                    placeholder="Author name"
                    value={formData.author}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="content"
                    placeholder="Write your blog..."
                    value={formData.content}
                    onChange={handleChange}
                    required
                />

                <button
                    type="button"
                    onClick={handleImprove}
                    disabled={aiLoading || !formData.content.trim()}
                >
                    {aiLoading ? 'Improving...' : 'Improve with AI'}
                </button>


                {aiSuggestion && (
                    <div>
                        <h3>AI Improved Version</h3>

                        <p>{aiSuggestion}</p>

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
                            Accept
                        </button>

                        <button
                            type="button"
                            onClick={() => setAiSuggestion('')}
                        >
                            Reject
                        </button>
                    </div>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Publishing...' : 'Publish Blog'}
                </button>
            </form>

            {error && <p>{error}</p>}
        </div>
    );
}

export default CreateBlog;
