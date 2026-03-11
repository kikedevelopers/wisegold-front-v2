import { Menu, MenuItem, styled } from "@mui/material"
import { Download, Eye } from "lucide-react"

interface DownloadMenuProps {
    anchorEl: HTMLElement | null
    open: boolean
    onClose: () => void
}

const StyledMenu = styled(Menu)(({ theme }) => ({
    "& .MuiPaper-root": {
        borderRadius: theme.spacing(1.5),
        minWidth: 280,
        padding: theme.spacing(1, 0),
        boxShadow: theme.shadows[4],
    },
}))

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.25, 2),
    fontSize: "0.875rem",
    color: theme.palette.text.primary,
    gap: theme.spacing(2),
    "&:hover": {
        backgroundColor: "#f8f6fc",
    },
}))

const MenuItemText = styled("span")({
    flex: 1,
})

export const DownloadMenu = ({ anchorEl, open, onClose }: DownloadMenuProps) => {
    return (
        <StyledMenu
            anchorEl={anchorEl}
            open={open}
            onClose={onClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
        >
            <StyledMenuItem onClick={onClose}>
                <MenuItemText>Customer Account Application</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={onClose}>
                <MenuItemText>Customer Account Profile</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={onClose}>
                <MenuItemText>Acknowledgment</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={onClose}>
                <MenuItemText>Download IDs</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={onClose}>
                <MenuItemText>Review</MenuItemText>
                <Eye size={18} />
            </StyledMenuItem>
        </StyledMenu>
    )
}
