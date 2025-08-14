import React from "react";
import { TextField, type TextFieldProps } from "@mui/material";

type InputProps = TextFieldProps;

const Input: React.FC<InputProps> = ({
  label,
  variant = "outlined",
  fullWidth = false,
  error = false,
  helperText = "",
  ...props
}) => {
  return (
    <TextField
      label={label}
      variant={variant}
      fullWidth={fullWidth}
      error={error}
      helperText={helperText}
      {...props}
    />
  );
};

export default Input;
