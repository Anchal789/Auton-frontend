import Snackbar, { SnackbarCloseReason } from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useToastStore } from "../store/useToast";

const ToastProvider = () => {
	const { open, message, type, close } = useToastStore();

	const handleClose = (
		event?: React.SyntheticEvent | Event, 
		reason?: SnackbarCloseReason,
	) => {
		if (reason === "clickaway") return;
		close();
	};

	return (
		<Snackbar
			open={open}
			autoHideDuration={4000}
			onClose={handleClose}
			anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
		>
			<Alert
				onClose={handleClose}
				severity={type}
				variant='filled'
				sx={{ width: "100%" }}
			>
				{message}
			</Alert>
		</Snackbar>
	);
};

export default ToastProvider;
