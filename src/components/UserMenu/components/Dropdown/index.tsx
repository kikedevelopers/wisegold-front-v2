import { Box, ListItemIcon, Menu, MenuItem, styled } from "@mui/material"
import { useCallback, type FC } from "react"
import { useMenuOptions } from "../../hooks/useMenuOptions"

const UserMenuList = styled(Menu)(({ theme }) => {
    return {
        "& .MuiPaper-root": {
            minWidth: "280px",
            border: `1px solid ${theme.palette.divider}`,
            "& .MuiList-root": {
                padding: 0,
                '& [data-option-id="logout"]': {
                    backgroundColor: theme.alpha(theme.palette.error.main, 0.1),
                    color: theme.palette.error.main,
                    "& .MuiListItemIcon-root": {
                        color: theme.palette.error.main,
                    }
                }
            },
            "& .MuiListItemIcon-root": {
                minWidth: "auto",
            }
        }
    }
})

const Dropdown: FC<Props> = ({ parentRef, onClose }) => {
    const options = useMenuOptions()

    const handleClickOption = useCallback((click?: () => void) => {
        click?.()
        setTimeout(() => {
            onClose?.()
        }, 100)
    }, [onClose])

    return (
        <UserMenuList
            anchorEl={parentRef}
            open={Boolean(parentRef)}
            onClose={onClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "center",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "center",
            }}
            slotProps={{
                paper: {
                    elevation: 0
                }
            }}
        >
            {options.map((option, index) => {
                const { id, label, icon, onClick } = option
                return (
                    <MenuItem key={`${id}-${index}`} onClick={() => handleClickOption(onClick)} data-option-id={id} >
                        <Box flex={1} >
                            {label}
                        </Box>
                        <ListItemIcon>
                            {icon}
                        </ListItemIcon>
                    </MenuItem>
                )
            })}
        </UserMenuList>
    )
}

interface Props {
    parentRef?: HTMLElement | null,
    onClose?: () => void,
}


export default Dropdown