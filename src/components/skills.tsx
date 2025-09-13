import React from "react";
import { Box, Typography, Chip, Container, Stack } from "@mui/material";

const frontendSkills = ["React", "Angular", "TypeScript", "JavaScript", "Tailwind", "Bootstrap"];
const backendSkills = [".NET Core", "C#", "MVC", "Entity Framework", "Microservices", "REST APIs"];
const devopsSkills = ["Azure", "Azure DevOps", "Jenkins", "CI/CD", "SonarQube"];
const databaseSkills = ["Microsoft SQL Server", "Advanced Queries", "Performance Tuning"];

const Skills: React.FC = () => (
  <Box
    id="skills"
    sx={{
      backgroundColor: "#191919",
      color: "#fff",
      py: { xs: 8, sm: 12 },
      px: { xs: 3, sm: 16 },
      minHeight: "50vh",
    }}
  >
    <Container maxWidth="md">
      <Typography 
        variant="h2" 
        sx={{ 
          fontWeight: 900, 
          mb: 4, 
          letterSpacing: "-0.03em",
          fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem", lg: "3rem" },
          lineHeight: { xs: 1.2, sm: 1.3 },
          wordBreak: "break-word"
        }}
      >
        Skills & Technologies
      </Typography>

      <Typography variant="h5" sx={{ mt: 3, mb: 1, fontSize: { xs: "1.3rem", sm: "1.5rem" } }}>Frontend</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3, gap: 1 }}>
        {frontendSkills.map(skill => (
          <Chip 
            key={skill} 
            label={skill} 
            sx={{ 
              bgcolor: "#232D3F", 
              color: "#f8f89d", 
              fontWeight: 700,
              fontSize: { xs: "0.8rem", sm: "0.9rem" },
              height: { xs: 28, sm: 32 }
            }} 
          />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1, fontSize: { xs: "1.3rem", sm: "1.5rem" } }}>Backend</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3, gap: 1 }}>
        {backendSkills.map(skill => (
          <Chip 
            key={skill} 
            label={skill} 
            sx={{ 
              bgcolor: "#232D3F", 
              color: "#f8f89d", 
              fontWeight: 700,
              fontSize: { xs: "0.8rem", sm: "0.9rem" },
              height: { xs: 28, sm: 32 }
            }} 
          />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1, fontSize: { xs: "1.3rem", sm: "1.5rem" } }}>DevOps & Tools</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3, gap: 1 }}>
        {devopsSkills.map(skill => (
          <Chip 
            key={skill} 
            label={skill} 
            sx={{ 
              bgcolor: "#232D3F", 
              color: "#f8f89d", 
              fontWeight: 700,
              fontSize: { xs: "0.8rem", sm: "0.9rem" },
              height: { xs: 28, sm: 32 }
            }} 
          />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1, fontSize: { xs: "1.3rem", sm: "1.5rem" } }}>Database</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ gap: 1 }}>
        {databaseSkills.map(skill => (
          <Chip 
            key={skill} 
            label={skill} 
            sx={{ 
              bgcolor: "#232D3F", 
              color: "#f8f89d", 
              fontWeight: 700,
              fontSize: { xs: "0.8rem", sm: "0.9rem" },
              height: { xs: 28, sm: 32 }
            }} 
          />
        ))}
      </Stack>
    </Container>
  </Box>
);

export default Skills;
