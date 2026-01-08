import { Box, Toolbar } from '@mui/material';
import { Outlet } from 'react-router';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const AppLayout = () => {

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar />
      <Sidebar />
      <Box
        component="main"
        sx={{
          backgroundColor: "#FFF",
          flexGrow: 1,
          height: '100vh',
          overflow: 'auto',
          px: 4,
          py: 2,
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

export default AppLayout;