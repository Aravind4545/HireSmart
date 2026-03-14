import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { applyToJob } from '../api/applicationsApi';

export default function JobCard({ job }) {
    const { user } = useAuth();
    const [applied, setApplied] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleApply = async () => {
        setLoading(true);
        setError('');
        try {
            await applyToJob(job.id, user.userId);
            setApplied(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to apply. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="job-card">
            <div className="job-card-header">
                <div className="job-company-row">
                    <div className="company-icon">🏢</div>
                    <span className="job-company">{job.companyName || 'Company'}</span>
                    {job.jobType && <span className="badge badge-primary">{job.jobType}</span>}
                </div>
            </div>

            <div className="job-card-body">
                <h2 className="job-title">{job.title}</h2>
                <div className="job-meta">
                    {job.location && <span className="job-meta-item">📍 {job.location}</span>}
                    {job.salary && <span className="job-meta-item">💰 {job.salary}</span>}
                </div>
                {job.description && (
                    <p className="job-description">{job.description}</p>
                )}
            </div>

            <div className="job-card-footer">
                {job.postedAt && (
                    <span className="job-posted">
                        Posted {new Date(job.postedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </span>
                )}

                {/* Apply button — candidates only */}
                {user?.role === 'CANDIDATE' && (
                    <div className="job-apply-area">
                        {error && <span className="apply-error">{error}</span>}
                        {applied ? (
                            <button className="btn btn-success btn-sm" disabled>
                                ✅ Applied
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={handleApply}
                                disabled={loading}
                            >
                                {loading ? 'Applying…' : 'Apply Now →'}
                            </button>
                        )}
                    </div>
                )}

                {/* View applicants — recruiter only */}
                {user?.role === 'RECRUITER' && (
                    <a href={`/jobs/${job.id}/applicants`} className="btn btn-outline btn-sm">
                        View Applicants
                    </a>
                )}
            </div>
        </div>
    );
}
