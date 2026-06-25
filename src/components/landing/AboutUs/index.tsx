import React from 'react';
import { Box, Container, Typography, Grid, Chip, Stack, useTheme, alpha } from '@mui/material';
import { EmojiEvents, Park, Favorite, Groups } from '@mui/icons-material';
import { motion } from 'framer-motion';

const values = [
  { icon: <EmojiEvents />, title: 'Award Winning', desc: 'Multiple Best Coffee Shop awards since 2018', color: '#D4AF37' },
  { icon: <Park />, title: 'Sustainable', desc: '100% ethically sourced, eco-friendly packaging', color: '#2A9D8F' },
  { icon: <Favorite />, title: 'Made with Love', desc: 'Every cup handcrafted by passionate baristas', color: '#E63946' },
  { icon: <Groups />, title: 'Community First', desc: 'Supporting local farmers and communities', color: '#457B9D' },
];

export const AboutUs: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #1C1209 0%, #2C1A0E 100%)'
          : 'linear-gradient(135deg, #F5E6D3 0%, #EDD5B8 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Box sx={{ position: 'relative' }}>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 2,
                    position: 'relative',
                  }}
                >
                  {[
                    'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=400',
                    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
                    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
                    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400',
                  ].map((src, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                    >
                      <Box
                        component="img"
                        src={src}
                        alt={`Coffee ${i}`}
                        sx={{
                          width: '100%',
                          height: 200,
                          objectFit: 'cover',
                          borderRadius: i === 1 ? '40px 16px 16px 16px' : i === 2 ? '16px 16px 40px 16px' : 3,
                          boxShadow: 4,
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>

                {/* Years badge */}
                <Box
                  sx={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bgcolor: 'primary.main', color: 'white',
                    borderRadius: '50%', width: 100, height: 100,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    boxShadow: `0 0 0 6px ${alpha(theme.palette.primary.main, 0.3)}`,
                    zIndex: 1,
                  }}
                >
                  <Typography variant="h5" fontWeight={900} lineHeight={1}>15</Typography>
                  <Typography variant="caption" fontWeight={600} textAlign="center" lineHeight={1.2}>Years of{'\n'}Excellence</Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Chip label="OUR STORY" sx={{ mb: 3, bgcolor: alpha(theme.palette.primary.main, 0.15), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
              <Typography variant="h3" fontWeight={800} gutterBottom>
                Brewing Happiness Since 2009
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
                What started as a tiny corner café with two espresso machines and one big dream has grown into a beloved community hub.
                We believe coffee is more than a drink — it's a ritual, a moment of connection, a daily act of self-care.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 5, lineHeight: 1.8 }}>
                Every bean we source tells a story of a farmer, a land, and a tradition. We travel to origin, build direct relationships,
                and pay fair prices because great coffee starts with great people.
              </Typography>

              <Stack spacing={2.5}>
                {values.map((v, i) => (
                  <motion.div key={v.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <Box
                        sx={{
                          width: 48, height: 48, borderRadius: 2, flexShrink: 0,
                          bgcolor: alpha(v.color, 0.15), color: v.color,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        {v.icon}
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700}>{v.title}</Typography>
                        <Typography variant="body2" color="text.secondary">{v.desc}</Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
