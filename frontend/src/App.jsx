import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TripsIndex from './pages/TripsIndex';
import TripLocationsIndex from './pages/TripLocationsIndex';
import PostsIndex from './pages/PostsIndex';
import UserSearch from './pages/UserSearch';
import UserProfile from './pages/UserProfile';
import LoginForm from './components/LoginForm';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/trips" element={<TripsIndex />} />
        <Route path="/trips/:tripId/locations" element={<TripLocationsIndex />} />
        <Route path="/trip-locations/:tripLocationId/posts" element={<PostsIndex />} />
        <Route path="/users/search" element={<UserSearch />} />
        <Route path="/users/:handle" element={<UserProfile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
