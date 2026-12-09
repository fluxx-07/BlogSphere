
import { Link } from 'react-router-dom';

function Landing() {
    return (
        <div className="landing-page">

            {/* Navbar */}
            <nav className="landing-navbar">
                <Link to="/" className="landing-brand">
                    BlogSphere<span>.</span>
                </Link>

                <div className="landing-nav-links">
                    <Link to="/login" className="landing-login">
                        Login
                    </Link>

                    <Link to="/register" className="landing-nav-button">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="landing-content">

                <span className="landing-tag">
                    YOUR SPACE. YOUR STORIES.
                </span>

                <h1>
                    Ideas deserve to be shared.
                    <span> Stories deserve to be read.</span>
                </h1>

                <p>
                    Write, discover and share ideas with a community
                    of curious minds. Your next story starts here.
                </p>

                <div className="landing-buttons">
                    <Link to="/register" className="landing-button primary">
                        Start Writing →
                    </Link>

                    <Link to="/login" className="landing-button secondary">
                        Explore BlogSphere
                    </Link>
                </div>

            </main>

            {/* Features Section */}
            <section className="landing-features">

                <div className="feature-card">
                    <div className="feature-icon">✍️</div>
                    <h3>Write</h3>
                    <p>
                        Turn your thoughts and experiences into
                        stories worth sharing.
                    </p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">✨</div>
                    <h3>Improve</h3>
                    <p>
                        Make your writing clearer and better
                        with AI-powered assistance.
                    </p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">📖</div>
                    <h3>Discover</h3>
                    <p>
                        Explore different perspectives and
                        discover interesting stories.
                    </p>
                </div>

            </section>

            <footer className="landing-footer">
                Made for people who love sharing ideas.
            </footer>

        </div>
    );
}

export default Landing;
