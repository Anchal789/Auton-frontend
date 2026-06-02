import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/useStore";
import { getRefreshToken } from "../utils/session";

type ProtectedRouteProps = {
	children: React.ReactNode;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
	const { isLoggedIn } = useAuth();
	const location = useLocation();

	const hasRefreshToken = !!getRefreshToken()

	if (!isLoggedIn && !hasRefreshToken) {
        return <Navigate to='/login' replace state={{ from: location.pathname }} />;
    }

	return <>{children}</>;
};

export default ProtectedRoute;
