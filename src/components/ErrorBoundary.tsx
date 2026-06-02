import React from "react";

type ErrorBoundaryState = {
	hasError: boolean;
	errorMessage: string;
};

class ErrorBoundary extends React.Component<
	{ children: React.ReactNode },
	ErrorBoundaryState
> {
	constructor(props: { children: React.ReactNode }) {
		super(props);
		this.state = { hasError: false, errorMessage: "" };
	}

	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		return {
			hasError: true,
			errorMessage: error?.message || "Unknown error",
		};
	}

	componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
		console.error("ErrorBoundary caught:", error, errorInfo);
	}

	handleRefresh = () => {
		window.location.reload();
	};

	render() {
		if (this.state.hasError) {
			return (
				<div
					style={{
						minHeight: "100vh",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						flexDirection: "column",
						textAlign: "center",
						padding: "20px",
					}}
				>
					<h2 style={{ marginBottom: "8px" }}>Oops something went wrong</h2>

					<p
						style={{
							color: "#6b7280",
							marginBottom: "16px",
							maxWidth: "400px",
						}}
					>
						{this.state.errorMessage}
					</p>

					<button
						onClick={this.handleRefresh}
						style={{
							padding: "10px 16px",
							backgroundColor: "#111827",
							color: "#fff",
							border: "none",
							borderRadius: "6px",
							cursor: "pointer",
						}}
					>
						Refresh
					</button>
				</div>
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
