import React, { useState } from 'react';
import {
  Box, Container, Typography, Grid, Card, CardMedia, CardContent,
  Button, Chip, IconButton, Tab, Tabs, useTheme, alpha, Rating
} from '@mui/material';
import { AddShoppingCart, Favorite, FavoriteBorder, LocalCafe } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_PRODUCTS, CATEGORY_LABELS } from '../../../constants/mockData';
import { ProductCategory } from '../../../types';

const categories: Array<{ key: string; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'espresso', label: 'Espresso' },
  { key: 'latte', label: 'Lattes' },
  { key: 'cold-brew', label: 'Cold Brew' },
  { key: 'tea', label: 'Tea' },
  { key: 'pastry', label: 'Pastries' },
];

export const FeaturedProducts: React.FC = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filtered = activeTab === 'all'
    ? MOCK_PRODUCTS.slice(0, 8)
    : MOCK_PRODUCTS.filter((p) => p.category === activeTab).slice(0, 8);

  const toggleFav = (id: string) =>
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);

  return (
    <Box id="menu" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip label="OUR MENU" sx={{ mb: 2, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>
              Crafted with Passion
            </Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={400} sx={{ maxWidth: 500, mx: 'auto' }}>
              From single-origin espresso to signature cold brews — every cup is a masterpiece
            </Typography>
          </Box>
        </motion.div>

        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 5,
            '& .MuiTabs-indicator': { height: 3, borderRadius: 2 },
            '& .MuiTab-root': { fontWeight: 600, fontSize: '0.9rem', px: 3, borderRadius: 2 },
          }}
        >
          {categories.map((c) => (
            <Tab key={c.key} value={c.key} label={c.label} />
          ))}
        </Tabs>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Grid container spacing={3}>
              {filtered.map((product, i) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id} sx={{ display: 'flex' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                    style={{ height: '100%' }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        cursor: 'pointer',
                        '&:hover .product-img': { transform: 'scale(1.08)' },
                        '&:hover': { boxShadow: 8 },
                      }}
                    >
                      <Box sx={{ position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                        <CardMedia
                          component="img"
                          image={product.image}
                          alt={product.name}
                          className="product-img"
                          sx={{
                            height: 180,
                            transition: 'transform 0.4s ease',
                            objectFit: 'cover',
                            display: 'block',
                            width: '100%',
                          }}
                        />
                        <Box sx={{ position: 'absolute', top: 8, left: 8, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                          {product.seasonal && (
                            <Chip label="Seasonal" size="small" sx={{ bgcolor: '#FF6B35', color: '#fff', fontWeight: 700, fontSize: '0.65rem' }} />
                          )}
                          {product.tags.includes('bestseller') && (
                            <Chip label="Best Seller" size="small" sx={{ bgcolor: '#D4AF37', color: '#fff', fontWeight: 700, fontSize: '0.65rem' }} />
                          )}
                        </Box>
                        <IconButton
                          onClick={() => toggleFav(product.id)}
                          sx={{
                            position: 'absolute', top: 8, right: 8,
                            bgcolor: 'background.paper', backdropFilter: 'blur(8px)',
                            '&:hover': { bgcolor: 'background.paper' },
                          }}
                          size="small"
                        >
                          {favorites.includes(product.id)
                            ? <Favorite fontSize="small" sx={{ color: 'error.main' }} />
                            : <FavoriteBorder fontSize="small" />}
                        </IconButton>
                      </Box>
                      <CardContent
                        sx={{
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          pb: '16px !important',
                        }}
                      >
                        <Chip
                          label={CATEGORY_LABELS[product.category]}
                          size="small"
                          sx={{ mb: 1, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontSize: '0.65rem', fontWeight: 700, alignSelf: 'flex-start' }}
                        />
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom noWrap>
                          {product.name}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            lineHeight: 1.5,
                            mb: 1.5,
                            minHeight: '2.25em',
                          }}
                        >
                          {product.description}
                        </Typography>
                        <Rating value={4.8} precision={0.5} size="small" readOnly sx={{ mb: 1.5 }} />
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
                          <Typography variant="h6" fontWeight={800} color="primary.main">
                            ₱{product.price}
                          </Typography>
                          <motion.div whileTap={{ scale: 0.9 }}>
                            <IconButton
                              size="small"
                              sx={{
                                bgcolor: 'primary.main', color: '#fff',
                                '&:hover': { bgcolor: 'primary.dark' },
                              }}
                            >
                              <AddShoppingCart fontSize="small" />
                            </IconButton>
                          </motion.div>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </AnimatePresence>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button variant="outlined" size="large" startIcon={<LocalCafe />} sx={{ px: 5, py: 1.5 }}>
            View Full Menu
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
