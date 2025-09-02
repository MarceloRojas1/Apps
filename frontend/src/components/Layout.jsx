import { AppBar, Toolbar, Typography, Button, Container, Stack } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>TravelLog</Typography>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={RouterLink} to="/">Home</Button>
            <Button color="inherit" component={RouterLink} to="/trips">Trips</Button>
            <Button color="inherit" component={RouterLink} to="/users/search">Buscar usuarios</Button>
            <Button color="inherit" component={RouterLink} to="/login">Login</Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </>
  );
}
