import AccountCircle from "@mui/icons-material/AccountCircle";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import LogoutIcon from '@mui/icons-material/Logout';
import Personal from '@mui/icons-material/Face3';

import React from "react";
import { useContext } from "react";
import { AuthContext } from './context/authContex'
import { useNavigate } from "react-router-dom";
import { colors } from "@mui/material";

const UpBarUser=()=>{
    const navigate=useNavigate();
    const [auth, setAuth] = React.useState(true);
    const [anchorEl, setAnchorEl] = React.useState(null);
    const{setRole}=useContext(AuthContext);
    const userName=localStorage.getItem("user name");

    const handleChange = (event) => {
      setAuth(event.target.checked);
    };
  
    const handleMenu = (event) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleLogout=()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user name");
        setRole("UNSIGNED");
        navigate("/");
    };

    const handlePersonalArea=()=>{
        navigate("/personalArea");
    };

return(
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
    <IconButton
    size="large"
    aria-label="account of current user"
    aria-controls="menu-appbar"
    aria-haspopup="true"
    onClick={handleMenu}
    color="green"
  sx={{ p: 1 }}
    >
    <AccountCircle />
    </IconButton>
    <Typography
      component="span"
      sx={{ color: 'gray', m: 0, lineHeight: 1, pt: '2px' }}
    >
      {userName}
    </Typography>
    <Menu
    id="menu-appbar"
    anchorEl={anchorEl}
    anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
    }}
    keepMounted
    transformOrigin={{
        vertical: "top",
        horizontal: "left"
    }}
    open={Boolean(anchorEl)}
    onClose={handleClose}
    >
    <MenuItem onClick={handleLogout}><LogoutIcon/> יציאה</MenuItem>
    <MenuItem onClick={handlePersonalArea}> <Personal/>אזור אישי</MenuItem>
    </Menu>
    </Box>
)}
export default UpBarUser