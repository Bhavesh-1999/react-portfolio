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

  // Email validation is handled by the browser's built-in validation
  // const validateEmail = (email: string) =>
  //   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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
        <Typography 
          variant="h2" 
          sx={{ 
            fontWeight: 900, 
            mb: 4, 
            letterSpacing: "-0.03em",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }
          }} 
          align="center"
        >
          Contact
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            mb: 4, 
            textAlign: "center",
            fontSize: { xs: "1rem", sm: "1.1rem" },
            lineHeight: 1.6
          }}
        >
          Feel free to reach out for freelance projects, remote opportunities, or just to say hello.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={{ xs: 2.5, sm: 3 }}>
            <TextField
              required
              fullWidth
              label="Name"
              name="name"
              variant="filled"
              value={formData.name}
              onChange={handleChange}
              InputProps={{ 
                sx: { 
                  backgroundColor: "#232323", 
                  color: "#fff",
                  fontSize: { xs: "1rem", sm: "1.1rem" }
                } 
              }}
              InputLabelProps={{ 
                sx: { 
                  color: "#aaa",
                  fontSize: { xs: "0.9rem", sm: "1rem" }
                } 
              }}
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
              InputProps={{ 
                sx: { 
                  backgroundColor: "#232323", 
                  color: "#fff",
                  fontSize: { xs: "1rem", sm: "1.1rem" }
                } 
              }}
              InputLabelProps={{ 
                sx: { 
                  color: "#aaa",
                  fontSize: { xs: "0.9rem", sm: "1rem" }
                } 
              }}
            />
            <TextField
              required
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              variant="filled"
              value={formData.message}
              onChange={handleChange}
              InputProps={{ 
                sx: { 
                  backgroundColor: "#232323", 
                  color: "#fff",
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  minHeight: { xs: "120px", sm: "140px" }
                } 
              }}
              InputLabelProps={{ 
                sx: { 
                  color: "#aaa",
                  fontSize: { xs: "0.9rem", sm: "1rem" }
                } 
              }}
            />

            {error && (
              <Typography 
                variant="body2" 
                color="error" 
                align="center"
                sx={{ fontSize: { xs: "0.8rem", sm: "0.875rem" } }}
              >
                {error}
              </Typography>
            )}

            <Button 
              type="submit" 
              variant="contained" 
              size="large" 
              color="primary" 
              fullWidth
              sx={{
                fontSize: { xs: "0.9rem", sm: "1rem" },
                py: { xs: 1.5, sm: 2 }
              }}
            >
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
