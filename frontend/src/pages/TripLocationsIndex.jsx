import { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Typography, List, ListItem, ListItemText, Button, Stack } from '@mui/material';
import { getTripLocations } from '../lib/api';

export default function TripLocationsIndex() {
  const { tripId } = useParams();
  const [locs, setLocs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTripLocations(tripId).then(setLocs).catch(e => setError(e.message));
  }, [tripId]);

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Locations del Trip #{tripId}</Typography>
      {error && <Typography color="error">Error: {error}</Typography>}
      <List>
        {locs.map(l => (
          <ListItem
            key={l.id}
            secondaryAction={
              <Button component={RouterLink} to={`/trip-locations/${l.id}/posts`}>
                Ver Posts
              </Button>
            }
          >
            <ListItemText primary={l.name || `Location #${l.id}`} secondary={l.city || l.description} />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
