import { Dialog, DialogTitle, IconButton, styled } from "@mui/material"

export const StyledDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialog-paper": {
        borderRadius: theme.spacing(3),
        maxWidth: 680,
        width: "100%",
    },
}))

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(2.5, 3),
    paddingBottom: theme.spacing(1.5),
    fontSize: "1.125rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
}))

export const CloseButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.secondary,
    padding: theme.spacing(0.5),
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
    },
}))
