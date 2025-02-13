"use client";
import React from "react";
import { Box, Container, Grid, Typography, TextField, Button, Link } from "@mui/material";
import { FaTelegramPlane, FaWhatsapp, FaPhone, FaEnvelope, FaRegUser } from "react-icons/fa";
import { FaSignalMessenger } from "react-icons/fa6";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <Box className="footer-section" sx={{ background: "#0D0D0D", color: "#fff", padding: "80px 0" }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Get in Touch Form */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" className="footer-title" sx={{ fontWeight: "bold", marginBottom: "20px" }}>Get in Touch</Typography>
            <form className="contact-form">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" variant="filled" margin="dense" required sx={{ background: "#1A1A1A", borderRadius: "5px", input: { color: "white" } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" variant="filled" margin="dense" required sx={{ background: "#1A1A1A", borderRadius: "5px", input: { color: "white" } }} />
                </Grid>
              </Grid>
              <TextField fullWidth label="Telephone" type="tel" variant="filled" margin="dense" required sx={{ background: "#1A1A1A", borderRadius: "5px", input: { color: "white" } }} />
              <TextField fullWidth label="Email" type="email" variant="filled" margin="dense" required sx={{ background: "#1A1A1A", borderRadius: "5px", input: { color: "white" } }} />
              <TextField fullWidth label="Message" multiline rows={4} variant="filled" margin="dense" required sx={{ background: "#1A1A1A", borderRadius: "5px", input: { color: "white" } }} />
              <Button variant="contained" className="footer-button" sx={{ background: "#1E3A8A", color: "white", fontWeight: "bold", borderRadius: "5px", marginTop: "15px", padding: "12px 20px" }}>Send Message</Button>
            </form>
          </Grid>

          {/* Quick Links & Legal Notice */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" className="footer-title" sx={{ fontWeight: "bold", marginBottom: "20px" }}>Quick Links</Typography>
            <Box className="quick-links" sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link href="/terms" underline="none" className="footer-link" sx={{ color: "#AFAFAF" }}>Terms & Conditions</Link>
              <Link href="/privacy" underline="none" className="footer-link" sx={{ color: "#AFAFAF" }}>Privacy Policy</Link>
            </Box>

            {/* Contact Us */}
            <Typography variant="h5" className="footer-title" sx={{ fontWeight: "bold", marginTop: "30px", marginBottom: "10px" }}>Contact Us</Typography>
            <Box className="social-links" sx={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "10px" }}>
              <Link href="https://wa.me/YOUR_WHATSAPP_NUMBER" target="_blank" className="social-icon" sx={{ color: "#AFAFAF", fontSize: "2rem" }}><FaWhatsapp /></Link>
              <Link href="https://t.me/YOUR_TELEGRAM_USERNAME" target="_blank" className="social-icon" sx={{ color: "#AFAFAF", fontSize: "2rem" }}><FaTelegramPlane /></Link>
              <Link href="https://signal.me/#p/YOUR_SIGNAL_NUMBER" target="_blank" className="social-icon" sx={{ color: "#AFAFAF", fontSize: "2rem" }}><FaSignalMessenger /></Link>
            </Box>
          </Grid>
        </Grid>

        {/* Legal Notice */}
        <Box className="legal-notice" sx={{ marginTop: "50px", fontSize: "0.9rem", opacity: "0.7", textAlign: "center", maxWidth: "80%", marginX: "auto" }}>
          <Typography variant="body2">
            Crownbridge Advisory refers to the Crownbridge Advisory Group network of member firms. Neither Crownbridge Advisory has any authority to bind or obligate any member firm, nor does any member firm have any authority to bind or obligate Crownbridge Advisory Group or other third-party member firms.
          </Typography>
          <Typography variant="body2">
            Crownbridge Advisory performs corporate advisory and account opening consultancy services through its registered Hong Kong branch.
          </Typography>
          <Typography variant="body2">
            Crownbridge Advisory is registered with I.C.O. – Information Commissioner’s Office, under the Data Protection (Charges and Information) Regulations 2018 (the Regulations).
          </Typography>
        </Box>
        
        {/* Copyright */}
        <Typography variant="body2" sx={{ marginTop: "30px", textAlign: "center", color: "#AFAFAF" }}>
          © {new Date().getFullYear()} Crownbridge Advisory. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
