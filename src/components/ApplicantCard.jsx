export default function ApplicantCard({ applicant }) {
    const { candidate, appliedAt } = applicant;

    const initials = candidate?.name
        ? candidate.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    const formattedDate = appliedAt
        ? new Date(appliedAt).toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        })
        : '—';

    return (
        <div className="applicant-card">
            <div className="applicant-avatar">{initials}</div>
            <div className="applicant-info">
                <span className="applicant-name">{candidate?.name || 'Unknown'}</span>
                <span className="applicant-email">{candidate?.email || '—'}</span>
            </div>
            <div className="applicant-date">Applied: {formattedDate}</div>
        </div>
    );
}
