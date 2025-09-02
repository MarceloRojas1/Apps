import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Grid, Card, CardContent } from '@mui/material';
import { getPostsForTripLocation } from '../lib/api';

export default function PostsIndex() {
  const { tripLocationId } = useParams();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPostsForTripLocation(tripLocationId).then(setPosts).catch(e => setError(e.message));
  }, [tripLocationId]);

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>Posts en Location #{tripLocationId}</Typography>
      {error && <Typography color="error">Error: {error}</Typography>}
      <Grid container spacing={2}>
        {posts.map(p => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">{p.title || `Post #${p.id}`}</Typography>
                <Typography variant="body2">{p.caption || p.body || '—'}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
