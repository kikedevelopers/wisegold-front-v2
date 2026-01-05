import { AppBar as MuiAppBar, styled, Toolbar } from '@mui/material';
import type { ComponentProps, FC } from 'react';
import { DRAWER_WIDTH } from '../../../../utils/constants';

type MuiAppBarProps = ComponentProps<typeof MuiAppBar>

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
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
    return (
        <AppBar position="absolute" {...props}>
            <Toolbar
                sx={{ pr: '24px' }}
            >
                :D
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;