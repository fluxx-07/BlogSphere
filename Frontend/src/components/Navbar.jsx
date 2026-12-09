
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
    const { token, setToken } = useContext(AuthContext);
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/');
    }

    return (
        <nav className="navbar">
            <Link to={token ? "/home" : "/"} className="navbar-brand">
                BlogSphere
            </Link>

            <div className="nav-links">
                {token ? (
                    <>
                        <Link to="/home">Home</Link>
                        <Link to="/create-blog" className="nav-create">
                            Create Blog
                        </Link>

                        <button
                            className="nav-logout"
                            onClick={handleLogout}
                        >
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
