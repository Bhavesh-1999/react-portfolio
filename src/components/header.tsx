import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const Header: React.FC = () => (
    <AppBar
        position="fixed"
        sx={{
            background: "rgba(25,25,25,0.95)", // dark and slightly transparent
            color: "#fff",
            boxShadow: "none",
            backdropFilter: "blur(6px)", // soft depth
            zIndex: 1000,
        }}
    >
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Bhavesh – .NET Full Stack Developer
      </Typography>
      <Box>
        <Button color="inherit" href="#projects">PROJECTS</Button>
        <Button color="inherit" href="#skills">SKILLS</Button>
        <Button color="inherit" href="#contact">CONTACT</Button>
      </Box>
    </Toolbar>
  </AppBar>
);

export default Header;
