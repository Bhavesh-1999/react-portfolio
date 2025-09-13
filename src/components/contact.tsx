import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Box, Typography, Container, TextField, Button,
  Snackbar, Alert, Stack
} from "@mui/material";

const SERVICE_ID = "service_lm4xa7x"; // from your EmailJS account
const TEMPLATE_ID = "template_afg2lrb"; // create in EmailJS
const PUBLIC_KEY = "vASDcPw45Gv-waFEO"; // EmailJS public key

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setError("Please fill in all fields.");
            return;
        }

        emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
                name: formData.name,         // matches {{name}}
                message: formData.message,   // matches {{message}}
                from_email: formData.email,   // matches {{from_email}}
                title: "Contact Message"
            },
            PUBLIC_KEY
        )
            .then(() => {
                setSuccessOpen(true);
                setFormData({ name: "", email: "", message: "" });
            })
            .catch((err) => {
                setError("Failed to send message, please try again.");
                console.error("EmailJS error:", err);
            });
    };



  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") return;
    setSuccessOpen(false);
  };

  return (
    <Box
      id="contact"
      sx={{
        backgroundColor: "#151515",
        color: "#fff",
        py: { xs: 8, sm: 12 },
        px: { xs: 3, sm: 16 },
        minHeight: "60vh",
      }}
    >
      <Container maxWidth="sm">
        <Typography variant="h2" sx={{ fontWeight: 900, mb: 4, letterSpacing: "-0.03em" }} align="center">
          Contact
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, textAlign: "center" }}>
          Feel free to reach out for freelance projects, remote opportunities, or just to say hello.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={3}>
            <TextField
              required
              fullWidth
              label="Name"
              name="name"
              variant="filled"
              value={formData.name}
              onChange={handleChange}
              InputProps={{ sx: { backgroundColor: "#232323", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#aaa" } }}
            />
            <TextField
              required
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              variant="filled"
              value={formData.email}
              onChange={handleChange}
              InputProps={{ sx: { backgroundColor: "#232323", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#aaa" } }}
            />
            <TextField
              required
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={5}
              variant="filled"
              value={formData.message}
              onChange={handleChange}
              InputProps={{ sx: { backgroundColor: "#232323", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#aaa" } }}
            />

            {error && (
              <Typography variant="body2" color="error" align="center">
                {error}
              </Typography>
            )}

            <Button type="submit" variant="contained" size="large" color="primary" fullWidth>
              Send Message
            </Button>
          </Stack>
        </Box>

        <Snackbar
          open={successOpen}
          autoHideDuration={4000}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
            Message sent successfully!
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Contact;
