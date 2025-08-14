import React from "react";
import { Button, type ButtonProps } from "@mui/material";

interface CustomButtonProps extends ButtonProps {
  label: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  variant = "contained",
  color = "primary",
  size = "medium",
  ...props
}) => {
  return (
    <Button variant={variant} color={color} size={size} {...props}>
      {label}
    </Button>
  );
};

export default CustomButton;
