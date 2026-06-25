import React from 'react';
import { Box, Skeleton, Card, CardContent, Grid } from '@mui/material';

export const ProductCardSkeleton: React.FC = () => (
  <Card>
    <Skeleton variant="rectangular" height={160} />
    <CardContent>
      <Skeleton width="70%" height={24} />
      <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
      <Skeleton width="30%" height={32} sx={{ mt: 1 }} />
    </CardContent>
  </Card>
);

export const StatCardSkeleton: React.FC = () => (
  <Card sx={{ p: 3 }}>
    <Skeleton variant="circular" width={48} height={48} />
    <Skeleton width="60%" height={40} sx={{ mt: 2 }} />
    <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
  </Card>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <Box>
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} height={60} sx={{ mb: 0.5, borderRadius: 2 }} />
    ))}
  </Box>
);

export const DashboardSkeleton: React.FC = () => (
  <Box sx={{ p: 3 }}>
    <Grid container spacing={3}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Grid item xs={12} sm={6} lg={3} key={i}>
          <StatCardSkeleton />
        </Grid>
      ))}
      <Grid item xs={12} md={8}>
        <Card sx={{ p: 3 }}>
          <Skeleton width="30%" height={28} />
          <Skeleton variant="rectangular" height={280} sx={{ mt: 2, borderRadius: 2 }} />
        </Card>
      </Grid>
      <Grid item xs={12} md={4}>
        <Card sx={{ p: 3 }}>
          <Skeleton width="40%" height={28} />
          {Array.from({ length: 5 }).map((_, i) => (
            <Box key={i} sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Skeleton variant="circular" width={36} height={36} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="60%" />
                <Skeleton width="30%" />
              </Box>
            </Box>
          ))}
        </Card>
      </Grid>
    </Grid>
  </Box>
);
