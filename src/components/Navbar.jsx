import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                {/* Logo */}
                <NavLink to="/jobs" className="navbar-logo">
                    HireSmart
                </NavLink>

                {/* Desktop navigation links */}
                <div className="navbar-links">
                    <NavLink
                        to="/jobs"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        Jobs
                    </NavLink>
                    {user?.role === 'RECRUITER' && (
                        <NavLink
                            to="/post-job"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            Post Job
                        </NavLink>
                    )}
                </div>

                {/* Right side: user info + logout */}
                <div className="navbar-right">
                    <div className="nav-avatar">{initials}</div>
                    <span className="nav-username">{user?.name}</span>
                    <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                        Logout
                    </button>
                    {/* Mobile hamburger */}
                    <button
                        className="hamburger"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            {/* Mobile drawer */}
            {menuOpen && (
                <div className="mobile-menu">
                    <NavLink to="/jobs" className="mobile-link" onClick={() => setMenuOpen(false)}>
                        Jobs
                    </NavLink>
                    {user?.role === 'RECRUITER' && (
                        <NavLink to="/post-job" className="mobile-link" onClick={() => setMenuOpen(false)}>
                            Post Job
                        </NavLink>
                    )}
                    <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
}
