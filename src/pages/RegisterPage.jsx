import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/authApi';

export default function RegisterPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'CANDIDATE',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleRoleToggle = (role) =>
        setForm((prev) => ({ ...prev, role }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.name || !form.email || !form.password) {
            setError('Please fill in all fields.');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            await register(form);
            // Redirect to login after successful registration
            navigate('/login');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <span className="auth-logo">🔷 HireSmart</span>
                <h1 className="auth-title">Create your account</h1>
                <p className="auth-subtitle">Join HireSmart today</p>

                {error && <div className="auth-error" style={{ marginBottom: 16 }}>{error}</div>}

                <form onSubmit={handleSubmit} className="form-stack" noValidate>
                    {/* Role toggle */}
                    <div className="form-group">
                        <label className="form-label">I am a</label>
                        <div className="role-toggle">
                            <button
                                type="button"
                                className={`role-toggle-btn ${form.role === 'CANDIDATE' ? 'active' : ''}`}
                                onClick={() => handleRoleToggle('CANDIDATE')}
                            >
                                👤 Candidate
                            </button>
                            <button
                                type="button"
                                className={`role-toggle-btn ${form.role === 'RECRUITER' ? 'active' : ''}`}
                                onClick={() => handleRoleToggle('RECRUITER')}
                            >
                                🏢 Recruiter
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Aravind Kumar"
                            className="form-input"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="form-input"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Min. 6 characters"
                            className="form-input"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                        {loading ? (
                            <><span className="spinner spinner-sm" style={{ borderTopColor: '#fff' }} /> Creating account…</>
                        ) : 'Create Account →'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/login">Sign in →</Link>
                </p>
            </div>
        </div>
    );
}
