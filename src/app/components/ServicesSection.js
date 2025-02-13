"use client";
import React from "react";
import { Box, Typography, Container, Grid, Button } from "@mui/material";
import "../styles/ServicesSection.css";
import { motion } from "framer-motion";
import { FiCreditCard } from "react-icons/fi";
import { FaBuilding, FaBriefcase, FaUsers, FaShieldAlt, FaGlobe, FaCalculator } from "react-icons/fa";

const services = [
  {
    category: "Most Popular Services",
    items: [
      { icon: <FiCreditCard size={40} color="#1E3A8A" />, text: "Card white label programs" },
      { icon: <FaBriefcase size={40} color="#1E3A8A" />, text: "Company formation" },
      { icon: <FaBuilding size={40} color="#1E3A8A" />, text: "License formation from scratch" },
      { icon: <FaShieldAlt size={40} color="#1E3A8A" />, text: "Bank account opening" },
      { icon: <FaUsers size={40} color="#1E3A8A" />, text: "Ready made licenses" },
      { icon: <FaBuilding size={40} color="#1E3A8A" />, text: "Ready made companies" },
    ],
  },
  {
    category: "Services for Financial Institutions",
    items: [
      { icon: <FiCreditCard size={40} color="#1E3A8A" />, text: "Visa or Mastercard membership" },
      { icon: <FaBriefcase size={40} color="#1E3A8A" />, text: "Correspondent bank account opening" },
      { icon: <FaGlobe size={40} color="#1E3A8A" />, text: "Assistance with BIC code issuance" },
      { icon: <FaShieldAlt size={40} color="#1E3A8A" />, text: "Safeguarding account opening" },
      { icon: <FaUsers size={40} color="#1E3A8A" />, text: "SWIFT membership" },
      { icon: <FaGlobe size={40} color="#1E3A8A" />, text: "SEPA membership" },
    ],
  },
  {
    category: "Other Legal Services",
    items: [
      { icon: <FaShieldAlt size={40} color="#1E3A8A" />, text: "Foundation and Trust formation" },
      { icon: <FaUsers size={40} color="#1E3A8A" />, text: "Recruitment of EU and International directors" },
      { icon: <FaBuilding size={40} color="#1E3A8A" />, text: "Ready made companies" },
      { icon: <FaBriefcase size={40} color="#1E3A8A" />, text: "HR company services to find AML officer" },
      { icon: <FaCalculator size={40} color="#1E3A8A" />, text: "Accounting services" },
      { icon: <FaGlobe size={40} color="#1E3A8A" />, text: "Crypto liquidity account with exchange" },
    ],
  },
];

const ServicesSection = () => {
  return (
    <Box className="services-section">
      <Container maxWidth="lg">
        <Typography variant="h3" className="services-header" sx={{ textAlign: "center", fontWeight: "bold", color: "#1E3A8A", marginBottom: "20px" }}>
          Crownbridge Advisory Services
        </Typography>
        {services.map((service, index) => (
          <Box key={index} className="service-box" sx={{ borderRadius: "16px", padding: "40px", boxShadow: "0px 6px 18px rgba(0, 0, 0, 0.15)", background: "white", transition: "all 0.3s ease-in-out", marginBottom: "10px", border: "1px solid #d6e4ff" }}>
            <Typography variant="h5" className="service-title" sx={{ fontWeight: "bold", color: "#1E3A8A", marginBottom: "15px" }}>
              {service.category}
            </Typography>
            <Grid container spacing={2.5}>
              {service.items.map((item, i) => (
                <Grid item xs={12} sm={6} md={4} key={i} className="service-item">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="service-icon-box"
                    style={{ background: "#EEF2FF", padding: "15px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", width: "60px", height: "60px", boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.15)" }}
                  >
                    {item.icon}
                  </motion.div>
                  <Typography variant="body1" className="service-text" sx={{ marginTop: "10px", fontSize: "1.1rem", color: "#444" }}>
                    {item.text}
                  </Typography>
                </Grid>
              ))}
            </Grid>
            <Box className="all-services-btn" sx={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
              <Button variant="contained" className="service-button" sx={{ borderRadius: "50px", padding: "14px 28px", background: "#1E3A8A", color: "white", fontWeight: "bold", fontSize: "1rem", '&:hover': { background: "#12264F" } }} endIcon={<FaGlobe color="white" />}>
                Explore All Services
              </Button>
            </Box>
          </Box>
        ))}
      </Container>
    </Box>
  );
};

export default ServicesSection;