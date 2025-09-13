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
      <Typography variant="h2" sx={{ fontWeight: 900, mb: 4, letterSpacing: "-0.03em" }}>
        Skills & Technologies
      </Typography>

      <Typography variant="h5" sx={{ mt: 3, mb: 1 }}>Frontend</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3 }}>
        {frontendSkills.map(skill => (
          <Chip key={skill} label={skill} sx={{ bgcolor: "#232D3F", color: "#f8f89d", fontWeight: 700 }} />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1 }}>Backend</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3 }}>
        {backendSkills.map(skill => (
          <Chip key={skill} label={skill} sx={{ bgcolor: "#232D3F", color: "#f8f89d", fontWeight: 700 }} />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1 }}>DevOps & Tools</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ mb: 3 }}>
        {devopsSkills.map(skill => (
          <Chip key={skill} label={skill} sx={{ bgcolor: "#232D3F", color: "#f8f89d", fontWeight: 700 }} />
        ))}
      </Stack>

      <Typography variant="h5" sx={{ mt: 3, mb: 1 }}>Database</Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1}>
        {databaseSkills.map(skill => (
          <Chip key={skill} label={skill} sx={{ bgcolor: "#232D3F", color: "#f8f89d", fontWeight: 700 }} />
        ))}
      </Stack>
    </Container>
  </Box>
);

export default Skills;
