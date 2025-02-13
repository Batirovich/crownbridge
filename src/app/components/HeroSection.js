"use client";
import React, { useEffect, useState } from "react";
import { Box, Typography, Container, Grid } from "@mui/material";
import "../styles/HeroSection.css";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "/hero/1.jpg",
  "/hero/2.jpg",
  "/hero/3.jpg",
  "/hero/4.jpg",
  "/hero/5.jpg",
  "/hero/6.jpg",
  "/hero/7.jpg",
];

const aboutImages = [
  "/hero/4.jpg",
  "/hero/5.jpg",
  "/hero/6.jpg",
  "/hero/7.jpg",
];

const HeroSection = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [aboutIndex, setAboutIndex] = useState(0);

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setHeroIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(heroInterval);
  }, []);

  useEffect(() => {
    const aboutInterval = setInterval(() => {
      setAboutIndex((prevIndex) => (prevIndex + 1) % aboutImages.length);
    }, 7000);
    return () => clearInterval(aboutInterval);
  }, []);

  return (
    <>
      <Box className="hero-section">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            className="hero-image"
            style={{ backgroundImage: `url(${heroImages[heroIndex]})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-text"
        >
          <Box className="hero-overlay">
            <Typography variant="h3" className="hero-heading">
              Building Bridges to Global Success
            </Typography>
            <Typography variant="h6" className="hero-subheading">
              Connecting businesses worldwide
            </Typography>
          </Box>
        </motion.div>
      </Box>
      
      {/* Professional About Us Section */}
      <Box className="about-us-section" sx={{ padding: "100px 0", backgroundColor: "#f5f5f5" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <Typography variant="h4" className="about-heading" gutterBottom>
                  About Us
                </Typography>
                <Typography variant="body1" className="about-text">
                  Crownbridge Advisory Group began as a small partnership and has evolved into a globally recognized consulting firm with a network of local agents across multiple industries, including banking, crypto, law, iGaming, investments, FX, and brokerage. With over a decade of experience, we have successfully executed 100+ major projects and established professional affiliations with more than 90 banking providers across onshore and offshore jurisdictions, serving over 2,000 clients worldwide.
                </Typography>
                <Typography variant="body1" className="about-text" mt={2}>
                  Specializing in remote bank account opening, company formation, licensing, and legal advisory services, Crownbridge Advisory is dedicated to excelling in high-class consulting. One of the key challenges in international business is securing remote banking solutions. Crownbridge Advisory bridges this gap by facilitating access to top-tier financial institutions without the need for travel or complex bureaucratic processes. Through our strategic partnerships with over 90 progressive banking providers, we help clients navigate high-risk industries, complex deposit flows, and stringent international KYC standards. Leveraging deep market research, we match each client with the most suitable banking partners, ensuring secure and tailored financial solutions.
                </Typography>
                <Typography variant="body1" className="about-text" mt={2} fontWeight="bold">
                  At Crownbridge, we don’t just provide consulting—we deliver clarity, efficiency, and results.
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={aboutIndex}
                  className="about-image"
                  style={{ backgroundImage: `url(${aboutImages[aboutIndex]})` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              </AnimatePresence>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default HeroSection;
