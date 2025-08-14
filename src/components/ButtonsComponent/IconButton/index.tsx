import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";

interface CustomIconButtonProps extends IconButtonProps {
  icon: React.ReactNode; // Aceita qualquer JSX/ícone
}

const IconButtonComponent: React.FC<CustomIconButtonProps> = ({
  icon,
  color = "primary",
  size = "medium",
  title,
  ...props
}) => {
  return (
    <Tooltip title={title}>
      <IconButton color={color} size={size} {...props}>
        {icon}
      </IconButton>
    </Tooltip>
  );
};

export default IconButtonComponent;
