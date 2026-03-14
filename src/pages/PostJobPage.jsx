import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { postJob } from '../api/jobsApi';

export default function PostJobPage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: '',
        companyName: '',
        location: '',
        salary: '',
        jobType: 'Full-time',
        description: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [apiError, setApiError] = useState('');

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!form.title.trim()) errs.title = 'Job title is required.';
        if (!form.companyName.trim()) errs.companyName = 'Company name is required.';
        if (!form.description.trim()) errs.description = 'Description is required.';
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setSuccessMsg('');
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setLoading(true);
        try {
            await postJob(user.userId, form);
            setSuccessMsg('✅ Job posted successfully!');
            setForm({ title: '', companyName: '', location: '', salary: '', jobType: 'Full-time', description: '' });
            setTimeout(() => navigate('/jobs'), 1500);
        } catch (err) {
            setApiError(err.response?.data?.message || 'Failed to post job. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <h1>Post a New Job</h1>
                <p>Fill in the details to publish your job listing</p>
            </div>

            <div className="form-card">
                {apiError && <div className="auth-error" style={{ marginBottom: 20 }}>{apiError}</div>}
                {successMsg && (
                    <div className="toast toast-success" style={{ marginBottom: 20 }}>
                        {successMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="form-stack" noValidate>
                    <div className="form-group">
                        <label className="form-label" htmlFor="title">Job Title *</label>
                        <input
                            id="title" name="title" type="text"
                            className={`form-input ${errors.title ? 'error' : ''}`}
                            placeholder="e.g. Senior Frontend Engineer"
                            value={form.title} onChange={handleChange}
                        />
                        {errors.title && <span className="form-helper-error">{errors.title}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="companyName">Company Name *</label>
                        <input
                            id="companyName" name="companyName" type="text"
                            className={`form-input ${errors.companyName ? 'error' : ''}`}
                            placeholder="e.g. Acme Corp"
                            value={form.companyName} onChange={handleChange}
                        />
                        {errors.companyName && <span className="form-helper-error">{errors.companyName}</span>}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="location">Location</label>
                            <input
                                id="location" name="location" type="text"
                                className="form-input"
                                placeholder="e.g. Bangalore, India"
                                value={form.location} onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="salary">Salary Range</label>
                            <input
                                id="salary" name="salary" type="text"
                                className="form-input"
                                placeholder="e.g. ₹12–18 LPA"
                                value={form.salary} onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="jobType">Job Type</label>
                        <select
                            id="jobType" name="jobType"
                            className="form-input"
                            value={form.jobType} onChange={handleChange}
                        >
                            <option>Full-time</option>
                            <option>Part-time</option>
                            <option>Contract</option>
                            <option>Internship</option>
                            <option>Remote</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="description">Description *</label>
                        <textarea
                            id="description" name="description"
                            className={`form-textarea ${errors.description ? 'error' : ''}`}
                            placeholder="Describe the role, responsibilities, and requirements…"
                            rows={5}
                            value={form.description} onChange={handleChange}
                        />
                        {errors.description && <span className="form-helper-error">{errors.description}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                        {loading ? (
                            <><span className="spinner spinner-sm" style={{ borderTopColor: '#fff' }} /> Posting…</>
                        ) : '🚀 Post Job'}
                    </button>
                </form>
            </div>
        </div>
    );
}
