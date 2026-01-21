import { List, Drawer as MuiDrawer, styled, Toolbar } from '@mui/material';
import { DRAWER_WIDTH } from '../../../../utils/constants';
import MenuItem from './components/MenuItem';
import { useSidebarNavigation } from './hooks/useSidebarNavigation';
import { useNavigate } from 'react-router';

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
                    width: theme.spacing(11),
                },
            }),
        },
    }),
);

const Sidebar = () => {
    const navigate = useNavigate()
    const { navigationList } = useSidebarNavigation()
    return (
        <>
            <Drawer variant="permanent" open={false}>
                <Toolbar />
                <List component="nav" disablePadding sx={{ padding: 1, display: "flex", justifyContent: "center", flexDirection: "column", gap: .5 }} >
                    {navigationList.map((item, index) => (
                        <MenuItem
                            key={`sidebar-item-${index}`}
                            label={item.name}
                            icon={item.icon}
                            isSelected={item.is_selected}
                            onClickNavigate={() => navigate(item.path)}
                        />
                    ))}
                </List>
            </Drawer>
        </>
    );
};

export default Sidebar;