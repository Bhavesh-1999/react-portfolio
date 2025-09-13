import React, { useState } from "react";
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemText,
  useMediaQuery,
  useTheme
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { text: 'PROJECTS', href: '#projects' },
    { text: 'SKILLS', href: '#skills' },
    { text: 'CONTACT', href: '#contact' }
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              component="a" 
              href={item.href}
              sx={{ 
                textAlign: 'center',
                '&:hover': {
                  backgroundColor: 'rgba(248, 248, 157, 0.1)'
                }
              }}
            >
              <ListItemText 
                primary={item.text} 
                sx={{ 
                  color: '#fff',
                  '& .MuiListItemText-primary': {
                    fontWeight: 600,
                    fontSize: '1rem'
                  }
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: "rgba(25,25,25,0.95)",
          color: "#fff",
          boxShadow: "none",
          backdropFilter: "blur(6px)",
          zIndex: 1000,
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            sx={{ 
              flexGrow: 1,
              fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.25rem' },
              fontWeight: 600
            }}
          >
            Bhavesh – .NET Full Stack Developer
          </Typography>
          
          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ ml: 2 }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navItems.map((item) => (
                <Button 
                  key={item.text}
                  color="inherit" 
                  href={item.href}
                  sx={{ 
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    '&:hover': {
                      backgroundColor: 'rgba(248, 248, 157, 0.1)'
                    }
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>
      
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 240,
            backgroundColor: 'rgba(25,25,25,0.98)',
            backdropFilter: 'blur(6px)',
            border: 'none'
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;
