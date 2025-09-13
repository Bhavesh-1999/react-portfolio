import React from "react";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';


const projects = [
  {
    title: "Truck Management System",
    duration: "July 2025 - August 2025",
    techStack: ["React (Vite)", ".NET Core", "Recoil", "FusionCharts"],
    description:
      "Developed an admin portal to manage trucks, drivers, and operational data for a UK client. Features include driver shift tracking, mileage monitoring, and real-time fleet performance insights using FusionCharts. Collaborated closely with backend APIs for data management, providing a scalable, user-friendly system that improved fleet visibility and operations.",
  },
  {
    title: "Screen Recorder/Transcript Generation Chrome Extension",
    duration: "2023",
    techStack: ["Angular 18", ".NET Core 8", "Azure Speech Service"],
    description: 
      "Built a Chrome extension for screen and audio recording with real-time and post-processing transcript generation via Azure Speech Service. Included frontend controls for recording management and backend APIs for metadata storage and session handling.",
  },
  {
    title: "Micro-Frontend Drive Management System",
    duration: "2024",
    techStack: ["Angular 18", ".NET Core 8", "Module Federation", "RESTful APIs"],
    description: 
      "Engineered a micro-frontend architecture-based file management system resembling OneDrive. Enabled folder and file operations with hierarchical navigation, multi-tenant capabilities, lazy loading of remote modules, and secure metadata persistence through backend services.",
  },
  {
    title: "Multi-Tenant Cargo/Logistic Management System",
    duration: "2023-2024",
    techStack: [".NET Core", "SignalR", "SQL Server", "Microservices", "Apex Charts"],
    description:
      "Designed and maintained scalable modules for cargo tracking and logistics with complex, optimized APIs. Implemented role-based access control, real-time notifications, various charts (fusion, gauge, apex), and multi-tenant architecture following advanced micro-frontends design patterns.",
  },
  {
    title: "Finance Management & Invoice System",
    duration: "2023",
    techStack: [".NET Core", "SQL Server", "Xunit", "NUnit", "Stripe Payment"],
    description:
      "Delivered an end-to-end finance system with invoicing, reporting, and budget planning. Focused on secure data handling and performance optimizations in SQL. Integrated unit testing and Stripe payment gateway for smooth transactions.",
  },
  {
    title: "Employee Management System",
    duration: "2022",
    techStack: [".NET MVC", "FCM", "Authentication"],
    description:
      "Developed internal and external employee management solutions with KRA/KPI tracking, leave management, and hierarchical workflows. Emphasized best coding practices and authentication.",
  },
  {
    title: "Resort Management System (ongoing)",
    duration: "2025 (In Progress)",
    techStack: ["React", ".NET Core", "SQL Server"],
    description:
      "Currently developing a comprehensive resort management platform to streamline booking, customer management, and service workflows. Focuses on a modern React frontend combined with a robust .NET Core backend and SQL Server for reliable data management.",
  },
];

const Projects: React.FC = () => (
  <Box
    id="projects"
    sx={{
      backgroundColor: "#191919",
      py: { xs: 8, sm: 12 },
      display: "flex",
      justifyContent: "center",
    }}
  >
    <Box
      sx={{
        width: "100%",
        maxWidth: 1100,
        px: { xs: 2, sm: 0 },
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontWeight: 900,
          color: "#fff",
          mb: 6,
          letterSpacing: "-0.03em",
        }}
      >
        Projects
      </Typography>
      <Grid container rowSpacing={{ xs: 4, sm: 6 }} columnSpacing={{ xs: 2, sm: 4 }}>
        {projects.map(({ title, duration, techStack, description }) => (
          <Grid item xs={12} md={6} key={title} {...({} as any)}>
            <Card
              sx={{
                backgroundColor: "#232323",
                color: "#fff",
                borderRadius: { xs: 2, sm: 4 },
                boxShadow: "0 4px 18px 0 rgba(0,0,0,0.20)",
                transition: "transform 0.2s, box-shadow 0.2s",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: { xs: "translateY(-2px)", sm: "translateY(-6px) scale(1.03)" },
                  boxShadow: "0 8px 32px 0 rgba(248,248,157,0.18)",
                  border: "1.5px solid #f8f89d",
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="#fff"
                  gutterBottom
                  sx={{ 
                    letterSpacing: "-0.02em",
                    fontSize: { xs: "1.3rem", sm: "1.5rem" },
                    lineHeight: 1.2
                  }}
                >
                  {title}
                </Typography>
                <Typography
                  variant="subtitle2"
                  color="#bbb"
                  gutterBottom
                  sx={{ 
                    mb: 2,
                    fontSize: { xs: "0.8rem", sm: "0.875rem" }
                  }}
                >
                  {duration}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ 
                    mb: 3, 
                    color: "#EEE", 
                    fontSize: { xs: "0.95rem", sm: "1.07rem" }, 
                    lineHeight: 1.7,
                    flexGrow: 1
                  }}
                >
                  {description}
                </Typography>
                <Stack 
                  direction="row" 
                  spacing={1} 
                  flexWrap="wrap"
                  sx={{ gap: 1, mt: "auto" }}
                >
                  {techStack.map(tech => (
                    <Chip
                      label={tech}
                      key={tech}
                      size="small"
                      sx={{
                        bgcolor: "#293364",
                        color: "#f8f89d",
                        fontWeight: 700,
                        fontSize: { xs: "0.7rem", sm: "0.75rem" },
                        height: { xs: 24, sm: 28 }
                      }}
                    />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default Projects;
