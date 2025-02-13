"use client";
import React from "react";
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const services = [
  "Bank Accounts",
  "Company Formation",
  "International Licensing",
  "Service for Financial Institutions",
  "Other Services",
];

const Header = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" sx={{ background: "#111", color: "white", boxShadow: "none" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>Crownbridge</Typography>
        
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          <Button color="inherit">Home</Button>
          <Button color="inherit" onClick={handleMenuOpen} endIcon={<ArrowDropDownIcon />}>Services</Button>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            {services.map((service, index) => (
              <MenuItem key={index} onClick={handleMenuClose}>{service}</MenuItem>
            ))}
          </Menu>
          <Button color="inherit">About Us</Button>
          <Button color="inherit">Contacts</Button>
        </Box>
        
        {/* Mobile Menu */}
        <IconButton edge="end" color="inherit" aria-label="menu" sx={{ display: { xs: "flex", md: "none" } }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <MenuIcon />
        </IconButton>
        {mobileMenuOpen && (
          <Box sx={{ position: "absolute", top: 64, right: 0, background: "#111", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: 2 }}>
            <Button color="inherit" onClick={() => setMobileMenuOpen(false)}>Home</Button>
            <Button color="inherit" onClick={handleMenuOpen} endIcon={<ArrowDropDownIcon />}>Services</Button>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              {services.map((service, index) => (
                <MenuItem key={index} onClick={handleMenuClose}>{service}</MenuItem>
              ))}
            </Menu>
            <Button color="inherit" onClick={() => setMobileMenuOpen(false)}>About Us</Button>
            <Button color="inherit" onClick={() => setMobileMenuOpen(false)}>Contacts</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
