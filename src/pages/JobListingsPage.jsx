import { useState, useEffect } from 'react';
import { getAllJobs } from '../api/jobsApi';
import JobCard from '../components/JobCard';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';

export default function JobListingsPage() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await getAllJobs();
            setJobs(data);
        } catch {
            setError('Failed to load jobs. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Client-side filter on title, company, or location
    const filtered = jobs.filter((job) => {
        const q = search.toLowerCase();
        return (
            job.title?.toLowerCase().includes(q) ||
            job.companyName?.toLowerCase().includes(q) ||
            job.location?.toLowerCase().includes(q)
        );
    });

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <h1>Find Your Next Opportunity</h1>
                <p>Browse open roles from top companies</p>
            </div>

            {/* Search */}
            <div className="search-bar-wrapper">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search jobs by title, company or location…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* States */}
            {loading && <Spinner fullPage />}

            {!loading && error && (
                <EmptyState
                    icon="⚠️"
                    title="Something went wrong"
                    subtitle={error}
                />
            )}

            {!loading && !error && filtered.length === 0 && (
                <EmptyState
                    icon="📭"
                    title="No jobs found"
                    subtitle={
                        search
                            ? `No results for "${search}". Try a different search.`
                            : 'No jobs are posted yet. Check back soon!'
                    }
                />
            )}

            {!loading && !error && filtered.length > 0 && (
                <div className="jobs-grid">
                    {filtered.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            )}
        </div>
    );
}
