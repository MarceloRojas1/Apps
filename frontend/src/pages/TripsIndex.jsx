import { useEffect, useState } from 'react';
import { Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { getTrips } from '../lib/api';

export default function TripsIndex() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTrips().then(setTrips).catch(e => setError(e.message));
  }, []);

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>Trips</Typography>
      {error && <Typography color="error">Error: {error}</Typography>}
      <Grid container spacing={2}>
        {trips.map(t => (
          <Grid item xs={12} sm={6} md={4} key={t.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{t.title || `Trip #${t.id}`}</Typography>
                <Typography variant="body2">{t.description || 'Sin descripción'}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={RouterLink} to={`/trips/${t.id}/locations`}>
                  Ver Locations
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
