import React from 'react';
import { Box, Typography, Button, Stack, Chip, Container, useTheme, alpha } from '@mui/material';
import { KeyboardArrowDown, Star, LocalCafe, DeliveryDining } from '@mui/icons-material';
import { motion, type Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const floatVariants: Variants = {
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
  } as any,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Hero: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #0F0A07 0%, #1C1209 40%, #2C1A0E 100%)'
          : 'linear-gradient(135deg, #FFF8F2 0%, #F5E6D3 40%, #EDD5B8 100%)',
      }}
    >
      {/* Decorative circles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 4 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
          style={{
            position: 'absolute',
            width: 300 + i * 200,
            height: 300 + i * 200,
            borderRadius: '50%',
            border: `2px solid ${theme.palette.primary.main}`,
            top: '50%', right: '-10%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        />
      ))}

      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 6, alignItems: 'center' }}>
          {/* Text Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
              <Chip
                icon={<Star sx={{ fontSize: '14px !important' }} />}
                label="4.9 Rating · 2,000+ Reviews"
                sx={{
                  mb: 3, bgcolor: alpha(theme.palette.primary.main, 0.15),
                  color: 'primary.main', fontWeight: 700, border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', lg: '4.5rem' },
                  lineHeight: 1.1,
                  mb: 3,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(135deg, #F5E6D3 30%, #C68B59 100%)'
                    : 'linear-gradient(135deg, #2C1A0E 30%, #C68B59 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Where Every Sip Tells a Story
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 480, fontWeight: 400, lineHeight: 1.7 }}
              >
                Handcrafted specialty coffee made from ethically sourced single-origin beans.
                Experience coffee the way it was meant to be — pure, rich, and unforgettable.
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<LocalCafe />}
                  onClick={() => navigate('/pos/cashier')}
                  sx={{
                    px: 4, py: 1.5,
                    background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #D4A77A 0%, #8B4A35 100%)' },
                  }}
                >
                  Order Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<DeliveryDining />}
                  sx={{ px: 4, py: 1.5, borderColor: 'primary.main', color: 'primary.main' }}
                  href="#menu"
                >
                  View Menu
                </Button>
              </Stack>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={4} sx={{ mt: 5 }}>
                {[{ num: '15+', label: 'Years of Craft' }, { num: '50+', label: 'Coffee Origins' }, { num: '2K+', label: 'Happy Customers' }].map((s) => (
                  <Box key={s.label}>
                    <Typography variant="h4" fontWeight={800} color="primary.main">{s.num}</Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>{s.label}</Typography>
                  </Box>
                ))}
              </Stack>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={floatVariants}
            animate="animate"
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <Box
              sx={{
                position: 'relative',
                display: { xs: 'none', lg: 'flex' },
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  width: 480, height: 480,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  boxShadow: `0 40px 80px ${alpha(theme.palette.primary.main, 0.4)}`,
                  border: `6px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
                  alt="Specialty Coffee"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>

              {/* Floating cards */}
              {[
                { text: '☕ Freshly Brewed', sub: 'Every 4 hours', top: '10%', left: '-20%' },
                { text: '🌱 100% Organic', sub: 'Ethically Sourced', bottom: '15%', right: '-20%' },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
                  style={{ position: 'absolute', ...card as any }}
                >
                  <Box
                    sx={{
                      bgcolor: 'background.paper',
                      borderRadius: 3, p: 1.5, px: 2,
                      boxShadow: 4,
                      border: `1px solid ${theme.palette.divider}`,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Typography variant="body2" fontWeight={700}>{card.text}</Typography>
                    <Typography variant="caption" color="text.secondary">{card.sub}</Typography>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)' }}
      >
        <Box
          component="a"
          href="#menu"
          sx={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            color: 'text.secondary', textDecoration: 'none', gap: 0.5,
          }}
        >
          <Typography variant="caption" fontWeight={600} letterSpacing={2} textTransform="uppercase">Scroll</Typography>
          <KeyboardArrowDown />
        </Box>
      </motion.div>
    </Box>
  );
};
