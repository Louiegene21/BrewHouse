import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Box, Button, IconButton, Container, Drawer,
  List, ListItem, ListItemButton, ListItemText, Typography,
  Avatar, Chip, Stack, useTheme, alpha, useScrollTrigger, Slide
} from '@mui/material';
import {
  Coffee, DarkMode, LightMode, Menu as MenuIcon, Close,
  PointOfSale, Phone
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store';
import { Hero } from '../../components/landing/Hero';
import { FeaturedProducts } from '../../components/landing/FeaturedProducts';
import { AboutUs } from '../../components/landing/AboutUs';
import { Testimonials } from '../../components/landing/Testimonials';
import { Gallery } from '../../components/landing/Gallery';
import { Location } from '../../components/landing/Location';
import { Contact } from '../../components/landing/Contact';
import { Footer } from '../../components/landing/Footer';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger();
  return <Slide appear={false} direction="down" in={!trigger}>{children}</Slide>;
}

export const LandingPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useUIStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <Box>
      {/* Landing Navbar */}
      <HideOnScroll>
        <AppBar
          position="fixed"
          elevation={scrolled ? 4 : 0}
          sx={{
            background: scrolled
              ? theme.palette.mode === 'dark' ? 'rgba(15,10,7,0.95)' : 'rgba(255,255,255,0.95)'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            transition: 'all 0.3s ease',
            color: scrolled
              ? theme.palette.text.primary
              : theme.palette.mode === 'dark' ? '#F5E6D3' : '#2C1A0E',
          }}
        >
          <Container maxWidth="lg">
            <Toolbar sx={{ px: '0 !important', minHeight: '72px !important', gap: 2 }}>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }} component="a" href="#home">
                  <Avatar sx={{ bgcolor: 'primary.main', width: 38, height: 38 }}>
                    <Coffee sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={800} color="inherit" lineHeight={1.1}>BrewHouse</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7, lineHeight: 1 }}>Specialty Coffee</Typography>
                  </Box>
                </Box>
              </motion.div>

              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, mx: 'auto' }}>
                {navLinks.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    sx={{
                      color: 'inherit', fontWeight: 600, px: 2,
                      '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1) },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>

              <Stack direction="row" spacing={1} alignItems="center">
                <IconButton onClick={toggleDarkMode} sx={{ color: 'inherit' }}>
                  {isDarkMode ? <LightMode /> : <DarkMode />}
                </IconButton>
                <Button
                  variant="outlined"
                  startIcon={<Phone />}
                  size="small"
                  href="tel:+6328123456"
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    borderColor: 'currentColor', color: 'inherit',
                    '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1) },
                  }}
                >
                  Call
                </Button>
                <Button
                  variant="contained"
                  startIcon={<PointOfSale />}
                  onClick={() => navigate('/pos/dashboard')}
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)',
                  }}
                >
                  POS System
                </Button>
                <IconButton
                  sx={{ display: { xs: 'flex', md: 'none' }, color: 'inherit' }}
                  onClick={() => setMobileOpen(true)}
                >
                  <MenuIcon />
                </IconButton>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, p: 2 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" fontWeight={800} color="primary.main">BrewHouse</Typography>
          <IconButton onClick={() => setMobileOpen(false)}><Close /></IconButton>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton href={link.href} onClick={() => setMobileOpen(false)} sx={{ borderRadius: 2 }}>
                <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button variant="outlined" fullWidth href="tel:+6328123456" startIcon={<Phone />}>Call Us</Button>
          <Button
            variant="contained" fullWidth startIcon={<PointOfSale />}
            onClick={() => { navigate('/pos/dashboard'); setMobileOpen(false); }}
            sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)' }}
          >
            POS System
          </Button>
        </Box>
      </Drawer>

      {/* Page Sections */}
      <Hero />
      <FeaturedProducts />
      <AboutUs />
      <Testimonials />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </Box>
  );
};
