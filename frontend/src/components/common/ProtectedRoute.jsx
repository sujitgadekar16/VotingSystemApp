import React, { Component } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

class ProtectedRoute extends Component {
    static contextType = UserContext;

    render() {
        const { allowedRoles } = this.props;
        const { isAuthenticated, user, loading } = this.context;

        if (loading) {
            return <div>Loading...</div>; // Or null, or a spinner
        }

        if (!isAuthenticated) {
            return <Navigate to="/login" replace />;
        }

        if (allowedRoles && user && !allowedRoles.includes(user.role)) {
            return <Navigate to="/dashboard" replace />;
        }

        return <Outlet />;
    }
}

export default ProtectedRoute;
