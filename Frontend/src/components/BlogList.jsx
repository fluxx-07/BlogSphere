
import { Link } from 'react-router-dom';

function BlogList({ blogs, onDelete }) {
    if (blogs.length === 0) {
        return <p>No blogs available yet.</p>;
    }

    return (
        <div className="blog-section">
            <h2 className="blog-section-title">Your Stories</h2>

            <div className="blog-grid">
                {blogs.map((blog) => (
                    <article className="blog-card" key={blog._id}>

                        <h3 className="blog-title">
                            <Link to={`/blogs/${blog._id}`}>
                                {blog.title}
                            </Link>
                        </h3>

                        <p className="blog-author">
                            By {blog.author}
                        </p>

                        <p className="blog-preview">
                            {blog.content.length > 200
                                ? blog.content.substring(0, 200) + '...'
                                : blog.content}
                        </p>

                        <div className="blog-card-actions">
                            <Link
                                className="blog-read"
                                to={`/blogs/${blog._id}`}
                            >
                                Read More
                            </Link>

                            <div>
                                <Link
                                    className="blog-action"
                                    to={`/blogs/${blog._id}/edit`}
                                >
                                    Edit
                                </Link>

                                <button
                                    className="blog-action"
                                    onClick={() => onDelete(blog._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                    </article>
                ))}
            </div>
        </div>
    );
}

export default BlogList;
