import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "../pages/Auth/LoginPage";
import Layout from "../layout/Layout";
import RegisterPage from "../pages/Auth/RegisterPage";
import { useAuth } from "../store/useStore";
import { useEffect } from "react";
import Projects from "../pages/Projects/ProjectsPage";
import { Landing } from "../pages/LandingPage/LandingPage";
import AiGeneratePage from "../pages/AiGenerate/AiGeneratePage";

const AppRoutes = () => {
	const { isLoggedIn } = useAuth();

	const navigate = useNavigate();

	useEffect(() => {
		const hasSession = !!localStorage.getItem("qasist_refresh");
		if (
			hasSession &&
			(location.pathname === "/login" || location.pathname === "/register")
		) {
			navigate("/projects", { replace: true });
		}
	}, [isLoggedIn, location.pathname]);

	return (
		<Routes>
			<Route path='/' element={<Landing />} />
			<Route path='/login' element={<LoginPage />} />
			<Route path='/register' element={<RegisterPage />} />

			<Route
				path='/'
				element={
					<ProtectedRoute>
						<Layout />
					</ProtectedRoute>
				}
			>	
				<Route path='/projects' element={<Projects />} />
				<Route path='/ai-generate' element={<AiGeneratePage />} />
			</Route>

			<Route path='*' element={<Navigate to='/projects' replace />} />
		</Routes>
	);
};

export default AppRoutes;
