
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
    const { token, setToken } = useContext(AuthContext);
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/login');
    }

    return (
        <nav>
            <h2>BlogSphere</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {token ? (
                    <>
                        <Link to="/create-blog">Create Blog</Link>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
