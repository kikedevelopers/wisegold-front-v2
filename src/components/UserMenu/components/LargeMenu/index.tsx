import { List, ListItemAvatar, ListItemText, Avatar, styled, ListItemButton, Box } from "@mui/material";
import type { FC } from "react";
import type { UserMenuProps } from "../../types";

const UserMenu = styled(List)(({ theme }) => {
    return {
        margin: 0,
        padding: 0,
        "& .MuiListItemButton-root": {
            padding: 0,
            "&:hover": {
                backgroundColor: "transparent",
            },
            "& .MuiListItemAvatar-root": {
                minWidth: "50px",
                "& .MuiAvatar-root": {
                    backgroundColor: theme.palette.brand["blue-500"],
                    color: "#000",
                    fontSize: "1.1em",
                    fontWeight: "bold",
                },
            },
            "& .MuiListItemText-root": {
                margin: 0,
                padding: 0,
                "& .MuiTypography-root": {
                    lineHeight: 1.3,
                    fontSize: "0.9rem",
                },
                "& .MuiListItemText-primary": {
                    fontWeight: "bold",
                },
                "& .MuiListItemText-secondary": {
                    fontSize: "0.780rem",
                    fontWeight: "500",
                },
            }
        }
    }
})

export const LargeMenu: FC<UserMenuProps> = ({ email, role }) => {
    const letter = email?.charAt(0).toUpperCase() || ""

    return (
        <>
            <UserMenu>
                <ListItemButton disableRipple>
                    <ListItemAvatar>
                        <Avatar sx={{ width: 35, height: 35 }}>
                            <Box>{letter}</Box>
                        </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                        primary={email}
                        secondary={role}
                    />
                </ListItemButton>
            </UserMenu>
        </>
    )
}