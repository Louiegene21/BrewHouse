import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  Chip, Stack, Divider, useTheme, alpha
} from '@mui/material';
import { LocationOn, AccessTime, Phone, Email, DirectionsCar } from '@mui/icons-material';
import { motion } from 'framer-motion';

const hours = [
  { day: 'Monday – Friday', time: '6:30 AM – 10:00 PM' },
  { day: 'Saturday', time: '7:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '8:00 AM – 9:00 PM' },
  { day: 'Holidays', time: '9:00 AM – 8:00 PM' },
];

export const Location: React.FC = () => {
  const theme = useTheme();
  const today = new Date().getDay();

  return (
    <Box
      id="location"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip label="FIND US" sx={{ mb: 2, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>Visit Our Coffee Haven</Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={400}>
              We're located in the heart of the city, easy to find and even easier to love
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={4} alignItems="stretch">
          <Grid item xs={12} lg={7}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Box
                sx={{
                  height: { xs: 300, lg: '100%' }, minHeight: 400,
                  borderRadius: 4, overflow: 'hidden', boxShadow: 6,
                  border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  position: 'relative', bgcolor: alpha(theme.palette.primary.main, 0.05),
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.672370584888!2d121.05450731536286!3d14.551750789824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c90264a0b0a9%3A0x41e81bf7c3dd2f18!2sBGC%2C%20Taguig%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1703000000000!5m2!1sen!2sph"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400 }}
                  allowFullScreen
                  loading="lazy"
                  title="Coffee Shop Location"
                />
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} lg={5}>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Stack spacing={3}>
                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Box sx={{ p: 1.5, bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 2, color: 'primary.main' }}>
                        <LocationOn />
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700}>Address</Typography>
                        <Typography variant="body2" color="text.secondary">
                          123 Brew Street, BGC<br />Taguig City, Metro Manila 1634
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {['5 min walk from BGC Bus Stop', 'Parking Available'].map((tag) => (
                        <Chip key={tag} label={tag} size="small" icon={<DirectionsCar sx={{ fontSize: '14px !important' }} />} variant="outlined" />
                      ))}
                    </Box>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                      <Box sx={{ p: 1.5, bgcolor: alpha(theme.palette.success.main, 0.1), borderRadius: 2, color: 'success.main' }}>
                        <AccessTime />
                      </Box>
                      <Typography variant="subtitle1" fontWeight={700}>Business Hours</Typography>
                    </Box>
                    <Stack spacing={1.5}>
                      {hours.map((h, i) => (
                        <Box key={h.day}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body2" color="text.secondary">{h.day}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="body2" fontWeight={600}>{h.time}</Typography>
                              {(i === 0 && today >= 1 && today <= 5) && (
                                <Chip label="Today" size="small" sx={{ bgcolor: 'success.main', color: '#fff', height: 18, fontSize: '0.6rem' }} />
                              )}
                            </Box>
                          </Box>
                          {i < hours.length - 1 && <Divider sx={{ mt: 1.5 }} />}
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="subtitle1" fontWeight={700} gutterBottom>Contact Us</Typography>
                    <Stack spacing={1.5}>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Phone fontSize="small" color="primary" />
                        <Typography variant="body2">+63 (2) 8123-4567</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Email fontSize="small" color="primary" />
                        <Typography variant="body2">hello@brewhouse.coffee</Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
