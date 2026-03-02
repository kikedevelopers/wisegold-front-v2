import { Box, Toolbar } from '@mui/material';
import { Outlet } from 'react-router';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { useGetAuthenticatedUser } from '@/hooks/useGetAuthenticatedUser';
import { useMemo } from 'react';
import { isCustomerUser } from '@/utils/typeGuards';
import CustomerProfileForm from '../Customer/components/CustomerProfileForm';

const AppLayout = () => {
  const { data } = useGetAuthenticatedUser()
  console.log(data)


  const isClientWithProfileComplete = useMemo(() => {
    if (isCustomerUser(data)) {
      if (data.profile_details === "COMPLETED" && data.identity_verification === "COMPLETED") {
        return true
      }
    }
    return false
  }, [data])

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar />
      {isCustomerUser(data) ?
        <>
          {isClientWithProfileComplete && <Sidebar />}
        </>
        :
        <Sidebar />
      }
      <Box
        component="main"
        sx={{
          backgroundColor: "#FFF",
          flexGrow: 1,
          height: '100vh',
          overflow: 'auto',
          px: 4,
          py: 2,
          overflowX: "hidden"
        }}
      >
        <Toolbar />

        {isCustomerUser(data) ?
          <>
            {isClientWithProfileComplete ? <Outlet /> : <CustomerProfileForm />}
          </>
          :
          <Outlet />
        }
      </Box>
    </Box>
  );
}

export default AppLayout;