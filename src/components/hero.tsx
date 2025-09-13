import React from "react";
import { Box, Typography, Button, Stack, Tooltip, IconButton } from "@mui/material";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
const Hero: React.FC = () => (
  <Box
    sx={{
      position: "relative",
      minHeight: "100vh",
      backgroundColor: "#121212",
      color: "white",
      overflow: "hidden",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    {/* Faded '2025' Background */}
    <Typography
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: { xs: "20%", sm: "25%" },
        left: { xs: "5%", sm: "8%" },
        fontSize: { xs: "15rem", sm: "18rem" },
        fontWeight: 800,
        color: "rgba(255, 255, 255, 0.08)",
        userSelect: "none",
        lineHeight: 1,
        zIndex: 0,
      }}
    >
      2025
    </Typography>

    {/* Main Content */}
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pl: { xs: 4, sm: 16 },
        pr: { xs: 4, sm: 0 },
        maxWidth: 900,
      }}
    >
      <Typography
        component="h1"
        variant="h1"
        sx={{
          fontWeight: 900,
          fontSize: { xs: "3.5rem", sm: "5rem" },
          letterSpacing: "-0.05em",
          marginBottom: 1,
          userSelect: "none",
        }}
      >
        Bhavesh Chavda
      </Typography>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 300,
          fontSize: { xs: "1.25rem", sm: "1.75rem" },
          marginBottom: 2,
        }}
      >
        .NET Full Stack Developer
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 300,
          marginBottom: 4,
        }}
      >
        Based in Gujarat, India
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Indie Flower', cursive",
          fontSize: { xs: "1rem", sm: "1.5rem" },
          color: "#f8f89d",
          marginBottom: 6,
          fontWeight: "normal",
        }}
      >
        “The Game Has Changed - Have You?”
      </Typography>

      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          color="primary"
          href="#contact"
          size="large"
          sx={{ minWidth: 140 }}
        >
          Contact
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          size="large"
          sx={{ minWidth: 180 }}
        >
          Download Resume
        </Button>
        <Tooltip title="Connect on LinkedIn" arrow>
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/bhavesh-chavda-0764aa154"
            target="_blank"
            rel="noopener noreferrer"
            color="primary"
            size="large"
            sx={{ ml: 1 }}
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon fontSize="inherit" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>

    {/* Bottom Right 'By' and Avatar */}
    <Box
      sx={{
        position: "absolute",
        bottom: 24,
        right: 24,
        color: "rgba(255, 255, 255, 0.3)",
        fontSize: 12,
        fontFamily: "'Indie Flower', cursive",
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Typography sx={{
          fontFamily: "'Indie Flower', cursive",
          fontSize: { xs: "1rem", sm: "1.5rem" },
          color: "#9df8b1ff",
          marginBottom: 6,
          fontWeight: "normal",
        }}>Get the things done on your fingertips</Typography>
      {/* Optionally add avatar image here */}
    </Box>
  </Box>
);

export default Hero;
