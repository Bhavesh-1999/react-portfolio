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
        top: { xs: "20%", sm: "20%", md: "25%" },
        left: { xs: "5%", sm: "5%", md: "8%" },
        fontSize: { xs: "6rem", sm: "10rem", md: "15rem", lg: "18rem" },
        fontWeight: 800,
        color: "rgba(255, 255, 255, 0.06)",
        userSelect: "none",
        lineHeight: 1,
        zIndex: 0,
        opacity: { xs: 0.5, sm: 0.7, md: 1 },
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
        pl: { xs: 3, sm: 8, md: 16 },
        pr: { xs: 3, sm: 8, md: 0 },
        maxWidth: { xs: "100%", md: 900 },
        pt: { xs: 8, sm: 0 }, // Add top padding for mobile to account for header
      }}
    >
      <Typography
        component="h1"
        variant="h1"
        sx={{
          fontWeight: 900,
          fontSize: { xs: "2.8rem", sm: "3.8rem", md: "4.8rem", lg: "5.2rem" },
          letterSpacing: "-0.05em",
          marginBottom: 1,
          userSelect: "none",
          lineHeight: { xs: 1.1, sm: 1.2 },
        }}
      >
        Bhavesh Chavda
      </Typography>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 300,
          fontSize: { xs: "1.2rem", sm: "1.5rem", md: "1.7rem", lg: "1.8rem" },
          marginBottom: 2,
          lineHeight: 1.3,
        }}
      >
        .NET Full Stack Developer
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 300,
          marginBottom: 4,
          fontSize: { xs: "1rem", sm: "1.1rem" },
        }}
      >
        Based in Gujarat, India
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Indie Flower', cursive",
          fontSize: { xs: "1rem", sm: "1.3rem", md: "1.5rem", lg: "1.6rem" },
          color: "#f8f89d",
          marginBottom: { xs: 4, sm: 6 },
          fontWeight: "normal",
          lineHeight: 1.4,
        }}
      >
        "The Game Has Changed - Have You?"
      </Typography>

      <Stack 
        direction={{ xs: "column", sm: "row" }} 
        spacing={{ xs: 2, sm: 2 }}
        sx={{ 
          flexWrap: "wrap",
          gap: { xs: 2, sm: 2 },
          mb: { xs: 0, sm: 0 }
        }}
      >
        <Button
          variant="contained"
          color="primary"
          href="#contact"
          size="large"
          sx={{ 
            minWidth: { xs: "100%", sm: 140 },
            fontSize: { xs: "0.9rem", sm: "1rem" }
          }}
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
          sx={{ 
            minWidth: { xs: "100%", sm: 180 },
            fontSize: { xs: "0.9rem", sm: "1rem" }
          }}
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
            sx={{ 
              ml: { xs: 0, sm: 1 },
              alignSelf: { xs: "center", sm: "flex-start" },
              mb: { xs: 0, sm: 0 }
            }}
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
        bottom: { xs: 16, sm: 24 },
        right: { xs: 16, sm: 24 },
        left: { xs: 16, sm: "auto" },
        color: "rgba(255, 255, 255, 0.3)",
        fontSize: 12,
        fontFamily: "'Indie Flower', cursive",
        display: "flex",
        alignItems: "center",
        justifyContent: { xs: "center", sm: "flex-start" },
        gap: 1,
        textAlign: { xs: "center", sm: "left" },
        width: { xs: "calc(100% - 32px)", sm: "auto" },
      }}
    >
      <Typography sx={{
          fontFamily: "'Indie Flower', cursive",
          fontSize: { xs: "0.9rem", sm: "1.1rem", md: "1.3rem" },
          color: "#9df8b1ff",
          marginBottom: 0,
          fontWeight: "normal",
          lineHeight: 1.3,
          textAlign: "center",
        }}>Get the things done on your fingertips</Typography>
      {/* Optionally add avatar image here */}
    </Box>
  </Box>
);

export default Hero;
