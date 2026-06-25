import React, { useState } from 'react';
import {
  Box, Container, Typography, Card, CardContent, Avatar,
  Rating, Chip, IconButton, useTheme, alpha
} from '@mui/material';
import { ArrowBack, ArrowForward, FormatQuote } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_TESTIMONIALS } from '../../../constants/mockData';

export const Testimonials: React.FC = () => {
  const theme = useTheme();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => { setDirection(1); setCurrent((p) => (p + 1) % MOCK_TESTIMONIALS.length); };
  const prev = () => { setDirection(-1); setCurrent((p) => (p - 1 + MOCK_TESTIMONIALS.length) % MOCK_TESTIMONIALS.length); };

  const t = MOCK_TESTIMONIALS[current];

  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #0F0A07 0%, #1C1209 100%)'
          : 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Chip label="TESTIMONIALS" sx={{ mb: 2, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
          <Typography variant="h3" fontWeight={800} gutterBottom>
            What Our Customers Say
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={400} sx={{ mb: 8 }}>
            Real stories from our coffee-loving community
          </Typography>
        </motion.div>

        <Box sx={{ position: 'relative', minHeight: 300 }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <Card
                sx={{
                  maxWidth: 720, mx: 'auto', p: { xs: 3, md: 5 },
                  boxShadow: theme.palette.mode === 'dark'
                    ? '0 20px 60px rgba(0,0,0,0.5)'
                    : '0 20px 60px rgba(198,139,89,0.15)',
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  position: 'relative', overflow: 'visible',
                }}
              >
                <FormatQuote
                  sx={{
                    position: 'absolute', top: -20, left: 32,
                    fontSize: 60, color: 'primary.main', opacity: 0.5,
                  }}
                />
                <CardContent sx={{ pt: 2 }}>
                  <Rating value={t.rating} readOnly sx={{ mb: 3 }} />
                  <Typography variant="h6" sx={{ mb: 4, lineHeight: 1.8, fontStyle: 'italic', fontWeight: 400 }}>
                    "{t.comment}"
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
                    <Avatar src={t.avatar} sx={{ width: 52, height: 52, boxShadow: 3 }} />
                    <Box sx={{ textAlign: 'left' }}>
                      <Typography variant="subtitle1" fontWeight={700}>{t.name}</Typography>
                      <Typography variant="caption" color="text.secondary">Verified Customer · {t.date}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4, alignItems: 'center' }}>
          <IconButton onClick={prev} sx={{ bgcolor: 'background.paper', boxShadow: 2, '&:hover': { bgcolor: 'primary.main', color: 'white' } }}>
            <ArrowBack />
          </IconButton>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {MOCK_TESTIMONIALS.map((_, i) => (
              <Box
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                sx={{
                  width: i === current ? 24 : 8, height: 8, borderRadius: 1,
                  bgcolor: i === current ? 'primary.main' : 'divider',
                  cursor: 'pointer', transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
          <IconButton onClick={next} sx={{ bgcolor: 'background.paper', boxShadow: 2, '&:hover': { bgcolor: 'primary.main', color: 'white' } }}>
            <ArrowForward />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};
