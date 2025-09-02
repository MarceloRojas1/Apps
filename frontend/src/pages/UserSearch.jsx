import { useState } from 'react';
import { TextField, Button, Stack, Typography, List, ListItem, ListItemText } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function UserSearch() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);

  const onSearch = () => {
    if (!q) return setResults([]);
    setResults([{ id: 1, handle: q.replace('@',''), name: 'Usuario demo' }]); // mock
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Buscar usuarios</Typography>
      <Stack direction="row" spacing={1}>
        <TextField label="Handle (@usuario)" value={q} onChange={e => setQ(e.target.value)} />
        <Button variant="contained" onClick={onSearch}>Buscar</Button>
      </Stack>
      <List>
        {results.map(u => (
          <ListItem key={u.id} component={RouterLink} to={`/users/${u.handle}`}>
            <ListItemText primary={`@${u.handle}`} secondary={u.name} />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
