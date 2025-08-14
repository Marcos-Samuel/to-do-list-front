import { Snackbar, Alert, type AlertColor } from "@mui/material";
import "./styles.css";

interface ToastProps {
  open: boolean;
  message: string;
  severity?: AlertColor;
  vertical?: "top" | "bottom";
  horizontal?: "left" | "center" | "right";
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({
  open,
  message,
  severity = "success",
  vertical = "top",
  horizontal = "center",

  duration = 3000,
}) => {
  return (
    <Snackbar
      anchorOrigin={{ vertical, horizontal }}
      open={open}
      autoHideDuration={duration}
    >
      <Alert severity={severity} variant="filled" sx={{ width: "100%" }}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Toast;
