import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * Wraps a route and enforces authentication + role-based access.
 *
 * @param {string[]} allowedRoles - Roles that may access this route.
 *   Pass empty array [] to allow any authenticated user.
 */
export default function ProtectedRoute({ children, allowedRoles = [] }) {
    const { user } = useAuth();

    // Not logged in → send to login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Wrong role → send back to jobs (not an error page)
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return <Navigate to="/jobs" replace />;
    }

    return children;
}
