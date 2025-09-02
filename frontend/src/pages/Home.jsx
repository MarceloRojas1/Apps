import { Card, CardContent, Typography, Button, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Home() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Bienvenido a TravelLog</Typography>
      <Typography variant="body1">
        Explora viajes públicos y destinos populares sin iniciar sesión.
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="h6">Explorar Trips</Typography>
          <Typography variant="body2">Lista de viajes desde la API.</Typography>
          <Button sx={{ mt: 1 }} variant="contained" component={RouterLink} to="/trips">
            Ver Trips
          </Button>
        </CardContent>
      </Card>
    </Stack>
  );
}
