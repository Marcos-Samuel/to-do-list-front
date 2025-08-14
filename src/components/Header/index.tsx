import { Typography } from "@mui/material";
import {
  getAuthUsername,
  clearAuthData,
  getAuthToken,
} from "../../services/auth.storage";
import "./styles.css";
import IconButtonComponent from "../ButtonsComponent/IconButton";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Header: React.FC = () => {
  const name = getAuthUsername();
  const navigate = useNavigate();
  const token = getAuthToken();
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, []);

  const handleLogoult = () => {
    clearAuthData();
    navigate("/");
  };
  const handleNavigate = () => {
    navigate("/home");
  };
  return (
    <header>
      <div className="curso-point" onClick={handleNavigate}>
        <Typography variant="h6">{`Olá ${name}!`}</Typography>
      </div>
      <div>
        <IconButtonComponent
          onClick={() => handleLogoult()}
          color="secondary"
          icon={<LogoutIcon />}
          title="Logoult"
        ></IconButtonComponent>
      </div>
    </header>
  );
};

export default Header;
