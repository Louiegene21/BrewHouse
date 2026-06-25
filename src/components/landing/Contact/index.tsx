import React from 'react';
import {
  Box, Container, Typography, Grid, Card, CardContent,
  TextField, Button, Chip, Stack, useTheme, alpha
} from '@mui/material';
import { Send, Phone, Email, LocationOn } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(3, 'Subject required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const contactInfo = [
  { icon: <Phone />, label: 'Call Us', value: '+63 (2) 8123-4567', color: '#2A9D8F' },
  { icon: <Email />, label: 'Email Us', value: 'hello@brewhouse.coffee', color: '#457B9D' },
  { icon: <LocationOn />, label: 'Visit Us', value: '123 Brew Street, BGC, Taguig', color: '#E63946' },
];

export const Contact: React.FC = () => {
  const theme = useTheme();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log('Contact form:', data);
    reset();
  };

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Chip label="CONTACT" sx={{ mb: 2, bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 700, letterSpacing: 2 }} />
            <Typography variant="h3" fontWeight={800} gutterBottom>Get in Touch</Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={400} sx={{ maxWidth: 480, mx: 'auto' }}>
              Have a question, event inquiry, or just want to say hi? We'd love to hear from you.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={5}>
          <Grid item xs={12} lg={5}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Stack spacing={3} sx={{ mb: 4 }}>
                {contactInfo.map((info) => (
                  <Box key={info.label} sx={{ display: 'flex', gap: 2.5, alignItems: 'center' }}>
                    <Box sx={{
                      p: 1.5, bgcolor: alpha(info.color, 0.12), borderRadius: 2,
                      color: info.color, display: 'flex', alignItems: 'center',
                    }}>
                      {info.icon}
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" fontWeight={600} letterSpacing={1} textTransform="uppercase">
                        {info.label}
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>{info.value}</Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>

              <Card sx={{ background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)', color: '#fff', p: 4 }}>
                <Typography variant="h5" fontWeight={800} gutterBottom>Loyalty Program</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.8 }}>
                  Join thousands of coffee lovers earning points with every sip.
                  Redeem for free drinks, discounts, and exclusive perks.
                </Typography>
                <Button variant="contained" sx={{ bgcolor: '#fff', color: '#6B3A2A', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}>
                  Join Free Today
                </Button>
              </Card>
            </motion.div>
          </Grid>

          <Grid item xs={12} lg={7}>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card sx={{ p: { xs: 3, md: 5 } }}>
                <Typography variant="h5" fontWeight={700} gutterBottom>Send Us a Message</Typography>
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth label="Your Name" {...register('name')}
                        error={!!errors.name} helperText={errors.name?.message}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth label="Email Address" type="email" {...register('email')}
                        error={!!errors.email} helperText={errors.email?.message}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth label="Subject" {...register('subject')}
                        error={!!errors.subject} helperText={errors.subject?.message}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth label="Message" multiline rows={5} {...register('message')}
                        error={!!errors.message} helperText={errors.message?.message}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit" variant="contained" size="large" fullWidth
                        disabled={isSubmitting} endIcon={<Send />}
                        sx={{
                          py: 1.5,
                          background: 'linear-gradient(135deg, #C68B59 0%, #6B3A2A 100%)',
                          '&:hover': { background: 'linear-gradient(135deg, #D4A77A 0%, #8B4A35 100%)' },
                        }}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
