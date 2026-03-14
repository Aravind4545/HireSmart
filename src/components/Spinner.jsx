export default function Spinner({ size = 'md', fullPage = false }) {
    const cls = `spinner spinner-${size}`;
    if (fullPage) {
        return (
            <div className="spinner-overlay">
                <span className={cls} />
            </div>
        );
    }
    return <span className={cls} />;
}
