import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getApplicants } from '../api/applicationsApi';
import ApplicantCard from '../components/ApplicantCard';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';

export default function ApplicantsPage() {
    const { jobId } = useParams();
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!jobId) return;
        fetchApplicants();
    }, [jobId]);

    const fetchApplicants = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await getApplicants(jobId);
            setApplicants(data);
        } catch {
            setError('Failed to load applicants. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            {/* Back navigation */}
            <button className="back-link" onClick={() => navigate(-1)}>
                ← Back to Jobs
            </button>

            <div className="page-header">
                <h1>Applicants</h1>
                {!loading && !error && (
                    <div className="stat-chip">
                        👥 {applicants.length} {applicants.length === 1 ? 'application' : 'applications'} received
                    </div>
                )}
            </div>

            {/* States */}
            {loading && <Spinner fullPage />}

            {!loading && error && (
                <EmptyState icon="⚠️" title="Something went wrong" subtitle={error} />
            )}

            {!loading && !error && applicants.length === 0 && (
                <EmptyState
                    icon="📋"
                    title="No applicants yet"
                    subtitle="No one has applied to this job yet. Share your listing to attract candidates!"
                />
            )}

            {!loading && !error && applicants.length > 0 && (
                <div className="applicants-list">
                    {applicants.map((applicant) => (
                        <ApplicantCard key={applicant.id} applicant={applicant} />
                    ))}
                </div>
            )}
        </div>
    );
}
