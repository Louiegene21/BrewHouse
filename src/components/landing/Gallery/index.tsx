import React from 'react';
import { Box, Container, Typography, Chip, useTheme, alpha } from '@mui/material';
import { motion } from 'framer-motion';

const images = [
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600', span: 2 },
  { src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400', span: 1 },
  { src: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=400', span: 1 },
  { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400', span: 1 },
  { src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600', span: 2 },
  { src: 'https://images.unsplash.com/photo-1516743619420-154b70a65fea?w=400', span: 1 },
];

export const Gallery: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      id="gallery"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #1C1209 0%, #2C1A0E 100%)'
          : 'linear-gradient(135deg, #F5E6D3 0%, #EDD5B8 100%)',
      }}
    >
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip label="GALLERY" sx={{ mb: 2, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>Life at BrewHouse</Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={400}>
              A glimpse into our world of coffee and community
            </Typography>
          </Box>
        </motion.div>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            gridAutoRows: '220px',
          }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              style={{ gridColumn: `span ${img.span}` }}
            >
              <Box
                sx={{
                  width: '100%', height: '100%', borderRadius: 3, overflow: 'hidden',
                  cursor: 'pointer', position: 'relative',
                  '&:hover img': { transform: 'scale(1.08)' },
                  '&:hover .overlay': { opacity: 1 },
                }}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={`Gallery ${i}`}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                />
                <Box
                  className="overlay"
                  sx={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(44,26,14,0.6) 0%, rgba(198,139,89,0.3) 100%)',
                    opacity: 0, transition: 'opacity 0.3s ease',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Typography variant="body1" color="white" fontWeight={700}>View Photo</Typography>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
