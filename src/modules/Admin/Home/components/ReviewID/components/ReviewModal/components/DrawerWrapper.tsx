import { Drawer, Box, IconButton, styled } from "@mui/material"

export const StyledDrawer = styled(Drawer)(({ theme }) => ({
    zIndex: theme.zIndex.modal + 1,
    "& .MuiBackdrop-root": {
        display: "none",
    },
    "& .MuiDrawer-paper": {
        width: 600,
        maxWidth: "100%",
        backgroundColor: theme.palette.background.paper,
        boxShadow: theme.shadows[8],
    },
}))

export const DrawerHeader = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(2.5, 3),
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
}))

export const DrawerTitle = styled(Box)({
    fontSize: "1.125rem",
    fontWeight: 600,
    color: "inherit",
})

export const CloseButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.secondary,
    padding: theme.spacing(0.5),
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
    },
}))

export const DrawerContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(3),
    overflowY: "auto",
    height: "calc(100% - 73px)",
    display: "flex",
    flexDirection: "column",
}))

export const ActionsWrapper = styled(Box)(({ theme }) => ({
    marginTop: "auto",
    paddingTop: theme.spacing(3),
    borderTop: `1px solid ${theme.palette.divider}`,
}))
