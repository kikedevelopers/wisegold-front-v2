import { Menu, MenuItem, styled } from "@mui/material"
import { Download, Eye } from "lucide-react"

interface DownloadMenuProps {
    anchorEl: HTMLElement | null
    open: boolean
    onClose: () => void
    onDownloadCustomerApplication?: () => void
    onDownloadCustomerProfile?: () => void
    onDownloadAcknowledgment?: () => void
    onDownloadIDs?: () => void
    onReview?: () => void
    isDisabled?: (type: "acknowledgment" | "customerApplication") => boolean
}

const StyledMenu = styled(Menu)(({ theme }) => ({
    zIndex: theme.zIndex.modal + 2,
    "& .MuiPaper-root": {
        borderRadius: theme.spacing(1.5),
        minWidth: 280,
        padding: theme.spacing(1, 0),
        boxShadow: theme.shadows[4],
    },
}))

const StyledMenuItem = styled(MenuItem, {
    shouldForwardProp: (prop) => prop !== "disabled",
})<{ disabled?: boolean }>(({ theme, disabled }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.25, 2),
    fontSize: "0.875rem",
    color: disabled ? theme.palette.text.disabled : theme.palette.text.primary,
    gap: theme.spacing(2),
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    "&:hover": {
        backgroundColor: disabled ? "transparent" : "#f8f6fc",
    },
}))

const MenuItemText = styled("span")({
    flex: 1,
})

export const DownloadMenu = ({
    anchorEl,
    open,
    onClose,
    onDownloadCustomerApplication,
    onDownloadCustomerProfile,
    onDownloadAcknowledgment,
    onDownloadIDs,
    onReview,
    isDisabled,
}: DownloadMenuProps) => {
    const handleItemClick = (handler?: () => void) => {
        if (handler) {
            handler()
        }
        onClose()
    }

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
            <StyledMenuItem
                onClick={() => handleItemClick(onDownloadCustomerApplication)}
                disabled={isDisabled?.("customerApplication")}
            >
                <MenuItemText>Customer Account Application</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={() => handleItemClick(onDownloadCustomerProfile)}>
                <MenuItemText>Customer Account Profile</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem
                onClick={() => handleItemClick(onDownloadAcknowledgment)}
                disabled={isDisabled?.("acknowledgment")}
            >
                <MenuItemText>Acknowledgment</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={() => handleItemClick(onDownloadIDs)}>
                <MenuItemText>Download IDs</MenuItemText>
                <Download size={18} />
            </StyledMenuItem>
            <StyledMenuItem onClick={() => handleItemClick(onReview)}>
                <MenuItemText>Review</MenuItemText>
                <Eye size={18} />
            </StyledMenuItem>
        </StyledMenu>
    )
}
