import React from 'react';
import {
  Box, Container, Typography, Grid, Stack, IconButton, Link,
  Divider, Chip, TextField, Button, Avatar, useTheme, alpha
} from '@mui/material';
import { Coffee, Facebook, Instagram, Twitter, YouTube, Send } from '@mui/icons-material';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(180deg, #1C1209 0%, #0F0A07 100%)'
          : 'linear-gradient(180deg, #2C1A0E 0%, #1A0D07 100%)',
        color: '#F5E6D3',
        pt: 8, pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5} sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <Coffee />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={800} color="#F5E6D3">BrewHouse</Typography>
                <Typography variant="caption" sx={{ color: '#C68B59' }}>Specialty Coffee Co.</Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(245,230,211,0.7)', mb: 3, lineHeight: 1.8 }}>
              Crafting exceptional coffee experiences since 2009. Every cup tells a story of passion, quality, and connection.
            </Typography>
            <Stack direction="row" spacing={1}>
              {[
                { icon: <Facebook />, label: 'Facebook' },
                { icon: <Instagram />, label: 'Instagram' },
                { icon: <Twitter />, label: 'Twitter' },
                { icon: <YouTube />, label: 'YouTube' },
              ].map((s) => (
                <motion.div key={s.label} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <IconButton
                    size="small"
                    aria-label={s.label}
                    sx={{
                      bgcolor: alpha('#C68B59', 0.15), color: '#C68B59',
                      '&:hover': { bgcolor: '#C68B59', color: '#fff' },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </motion.div>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" fontWeight={700} color="#F5E6D3" gutterBottom>Menu</Typography>
            <Stack spacing={1}>
              {['Espresso', 'Lattes', 'Cold Brew', 'Tea', 'Pastries', 'Seasonal'].map((item) => (
                <Link key={item} href="#menu" underline="none" sx={{ color: 'rgba(245,230,211,0.7)', '&:hover': { color: '#C68B59' }, fontSize: '0.875rem', transition: 'color 0.2s' }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" fontWeight={700} color="#F5E6D3" gutterBottom>Company</Typography>
            <Stack spacing={1}>
              {['About Us', 'Our Story', 'Careers', 'Franchising', 'Blog', 'Press'].map((item) => (
                <Link key={item} href="#about" underline="none" sx={{ color: 'rgba(245,230,211,0.7)', '&:hover': { color: '#C68B59' }, fontSize: '0.875rem', transition: 'color 0.2s' }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" fontWeight={700} color="#F5E6D3" gutterBottom>
              Stay Caffeinated
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(245,230,211,0.7)', mb: 2, lineHeight: 1.7 }}>
              Subscribe for exclusive deals, new menu drops, and coffee tips from our baristas.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                placeholder="your@email.com"
                size="small"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: alpha('#F5E6D3', 0.1), borderRadius: 2,
                    '& fieldset': { borderColor: alpha('#C68B59', 0.3) },
                    '&:hover fieldset': { borderColor: '#C68B59' },
                    '& input': { color: '#F5E6D3' },
                    '& input::placeholder': { color: 'rgba(245,230,211,0.5)' },
                  },
                }}
              />
              <Button variant="contained" sx={{ px: 2, borderRadius: 2 }} startIcon={<Send />}>
                Join
              </Button>
            </Box>
            <Box sx={{ mt: 3 }}>
              <Chip label="🔒 No spam, ever. Unsubscribe anytime." size="small"
                sx={{ bgcolor: alpha('#F5E6D3', 0.08), color: 'rgba(245,230,211,0.6)', fontSize: '0.7rem' }}
              />
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: alpha('#C68B59', 0.2), mb: 3 }} />

        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" sx={{ color: 'rgba(245,230,211,0.5)' }}>
            © 2024 BrewHouse Specialty Coffee Co. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} href="#" underline="none"
                sx={{ color: 'rgba(245,230,211,0.5)', '&:hover': { color: '#C68B59' }, fontSize: '0.75rem', transition: 'color 0.2s' }}
              >
                {item}
              </Link>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};
