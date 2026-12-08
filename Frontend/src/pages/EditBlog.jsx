
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        content: ''
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [aiSuggestion, setAiSuggestion] = useState('');

    useEffect(() => {
        async function fetchBlog() {
            try {
                const response = await fetch(
                    `https://blogsphere-backend-ckn4.onrender.com/blogs/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Failed to fetch blog');
                }

                const blog = data.blog || data;

                setFormData({
                    title: blog.title,
                    author: blog.author,
                    content: blog.content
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

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `https://blogsphere-backend-ckn4.onrender.com/blogs/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to update blog');
            }

            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) return <p>Loading blog...</p>;

    return (
        <div>
            <Navbar />

            <h1>Edit Blog</h1>

            <form onSubmit={handleSubmit} className="blog-form">
                <input
                    className="form-input"
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-input"
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    required
                />

                <textarea
                    className="form-textarea"
                    name="content"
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

                <button type="submit">Save Changes</button>
            </form>

            {error && <p>{error}</p>}
        </div>
    );
}

export default EditBlog;
