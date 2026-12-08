import { Link } from 'react-router-dom';
function BlogList({ blogs, onDelete }) {
    if (blogs.length === 0) {
        return <p>No blogs available yet.</p>;
    }

    return (
        <div>
            <h2>All Blogs</h2>

            {blogs.map((blog) => (
                <div key={blog._id}>
                    <h3>
                        <Link to={`/blogs/${blog._id}`}>
                            {blog.title}
                        </Link>
                    </h3>
                    <p>By {blog.author}</p>
                    <p>
                        {blog.content.length > 200
                            ? blog.content.substring(0, 200) + '...'
                            : blog.content}
                    </p>

                    <button
                        className="blog-action"
                        onClick={() => onDelete(blog._id)}
                    >
                        Delete
                    </button>

                    <button
                        className="blog-action"
                        onClick={() => window.location.href = `/blogs/${blog._id}/edit`}
                    >
                        Edit
                    </button>
                    
                </div>
            ))}
        </div>
    );
}

export default BlogList;
