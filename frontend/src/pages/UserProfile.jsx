import { useParams } from 'react-router-dom';
import { Typography, Stack, Card, CardContent } from '@mui/material';

export default function UserProfile() {
  const { handle } = useParams();
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Perfil de @{handle}</Typography>
      <Card>
        <CardContent>
          <Typography variant="subtitle1">Viajes públicos</Typography>
          <Typography variant="body2">Aquí listarías trips públicos del usuario.</Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
