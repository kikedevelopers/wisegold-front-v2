import { Box, AppBar as MuiAppBar, styled, Toolbar } from '@mui/material';
import type { ComponentProps, FC } from 'react';
import { DRAWER_WIDTH } from '../../../../utils/constants';
import CompanyLogo from './components/CompanyLogo';
import { UserMenu } from '@/components/UserMenu';
import { useGetAuthenticatedUser } from '@/hooks/useGetAuthenticatedUser';

type MuiAppBarProps = ComponentProps<typeof MuiAppBar>

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
    height: 64,
    backgroundColor: theme.palette.brand.whithe[900],
    borderBottom: `2px solid ${theme.palette.divider}`,
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: DRAWER_WIDTH,
        width: `calc(100% - ${DRAWER_WIDTH}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Navbar: FC<AppBarProps> = (props) => {
    const { data } = useGetAuthenticatedUser()

    return (
        <AppBar position="absolute" {...props} elevation={0} color='inherit' >
            <Toolbar>
                <Box flex={1} >
                    <CompanyLogo />
                </Box>
                <UserMenu email={data?.email} role={`role_${data?.user_type}`} />
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;