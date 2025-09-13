import React from "react";
import { Box, Typography, Container } from "@mui/material";

const About: React.FC = () => (
  <Box
    id="about"
    sx={{
      backgroundColor: "#151515",
      color: "#fff",
      py: { xs: 8, sm: 12 },
      px: { xs: 3, sm: 16 },
      minHeight: "60vh",
    }}
  >
    <Container maxWidth="md">
      <Typography
        variant="h2"
        sx={{ fontWeight: 900, mb: 4, letterSpacing: "-0.03em" }}
      >
        About Me
      </Typography>
      <Typography variant="body1" sx={{ fontSize: { xs: "1.1rem", sm: "1.3rem" }, mb: 2, lineHeight: 1.7 }}>
        Full Stack .NET Developer with 3.4+ years of proven expertise in enterprise projects at <b>Prioxis Technologies</b>, 1+ years in freelance web development. Specialized in React, Angular, .NET Core, SQL, and finance, transport, individuals and logistics domains.
      </Typography>
      <Typography variant="body1" sx={{ fontSize: { xs: "1.1rem", sm: "1.3rem" }, mb: 2, lineHeight: 1.7 }}>
        Skilled in agile methodologies, unit testing, CI/CD pipelines with Azure DevOps and Jenkins, microservices architecture, and database optimization, committed to delivering robust and user-centric software solutions globally.
      </Typography>
      <Typography variant="body1" sx={{ fontSize: { xs: "1.1rem", sm: "1.3rem" }, lineHeight: 1.7 }}>
        Based in Gujarat, India. Open to remote freelance and full-time development opportunities worldwide.
      </Typography>
    </Container>
  </Box>
);

export default About;
