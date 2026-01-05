import { Divider, IconButton, List, Drawer as MuiDrawer, styled, Toolbar } from '@mui/material';
import { DRAWER_WIDTH } from '../../../../utils/constants';

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        '& .MuiDrawer-paper': {
            position: 'relative',
            whiteSpace: 'nowrap',
            width: DRAWER_WIDTH,
            transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
            boxSizing: 'border-box',
            ...(!open && {
                overflowX: 'hidden',
                transition: theme.transitions.create('width', {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.leavingScreen,
                }),
                width: theme.spacing(7),
                [theme.breakpoints.up('sm')]: {
                    width: theme.spacing(9),
                },
            }),
        },
    }),
);

const Sidebar = () => {
    return (
        <>
            <Drawer variant="permanent" open={false}>
                <Toolbar
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        px: [1],
                    }}
                >
                    <IconButton onClick={() => null}>
                        {">"}
                    </IconButton>
                </Toolbar>
                <Divider />
                <List component="nav">
                    <Divider sx={{ my: 1 }} />
                </List>
            </Drawer>
        </>
    );
};

export default Sidebar;