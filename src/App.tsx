import AppRoutes from "./routes/routes";
import ToastProvider from "./ui/Toast";

function App() {
	return (
		<>
			<AppRoutes />
			<ToastProvider />
		</>
	);
}

export default App;
