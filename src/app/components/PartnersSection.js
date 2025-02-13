"use client";
import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import "../styles/PartnersSection.css";

const logos = [
    "/partners/partner1.jpg",
    "/partners/partner2.jpg",
    "/partners/partner3.png",
    "/partners/partner4.jpg",
    "/partners/partner5.jpg",
    "/partners/partner6.png",
    "/partners/partner7.png",
];

const PartnersSection = () => {
  return (
    <Box className="partners-section" sx={{ 
      padding: "100px 0", 
      overflow: "hidden", 
      background: "linear-gradient(to bottom left, #e0eafc, #cfdef3)", 
      display: "flex", 
      flexDirection: "column", 
      justifyContent: "center", 
      alignItems: "center", 
      position: "relative", 
      minHeight: "300px" 
    }}>
      <Typography 
        variant="h3" 
        sx={{ 
          fontWeight: "bold", 
          marginBottom: "50px", 
          textAlign: "center", 
          color: "#1E3A8A", 
          letterSpacing: "1px", 
          textTransform: "uppercase", 
          padding: "10px 20px", 
          borderRadius: "8px", 
          background: "rgba(255, 255, 255, 0.8)", 
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)"
        }}
      >
        Trusted Partners
      </Typography>
      <Container maxWidth="xl">
        <motion.div
          className="partners-slider"
          animate={{ x: ["100%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          style={{ 
            display: "flex", 
            gap: "80px", 
            alignItems: "center", 
            width: "max-content", 
            position: "absolute", 
            left: 0, 
            bottom: "30px" 
          }}
        >
          {logos.map((logo, index) => (
            <Box key={index} className="partner-logo" sx={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              width: "200px", 
              height: "120px", 
              background: "rgba(255, 255, 255, 0.9)", 
              borderRadius: "12px", 
              padding: "15px", 
              boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.2)", 
              backdropFilter: "blur(6px)",
              position: "relative", 
              zIndex: 1 
            }}>
              <Image src={logo} alt={`Partner ${index + 1}`} width={150} height={80} style={{ objectFit: "contain", filter: "contrast(1.1) brightness(1)" }} />
            </Box>
          ))}
        </motion.div>
      </Container>
    </Box>
  );
};

export default PartnersSection;