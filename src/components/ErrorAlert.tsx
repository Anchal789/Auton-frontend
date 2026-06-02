import { ErrorOutlined } from "@mui/icons-material";
import { Alert } from "@mui/material";

interface ErrorAlertProps {
  message: string | null;
}

const ErrorAlert = ({ message }: ErrorAlertProps) => {
  if (!message) return null;
  return (
    <Alert
      severity="error"
      icon={<ErrorOutlined fontSize="small" />}
      sx={{
        fontSize: "12px",
        borderRadius: "8px",
        py: 0.5,
        "& .MuiAlert-message": { display: "flex", alignItems: "center" },
      }}
    >
      {message}
    </Alert>
  );
};

export default ErrorAlert;