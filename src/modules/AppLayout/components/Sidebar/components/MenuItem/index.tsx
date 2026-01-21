import { alpha, Box, ListItemButton, type ListItemButtonProps, Stack, styled } from "@mui/material"
import type { FC, ReactNode } from "react"

const ItemButton = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== 'isOpenSidebar' && prop !== 'isSelected',
})<ListItemButtonProps & { isOpenSidebar?: boolean, isSelected?: boolean }>(({ theme, isSelected }) => ({
    // ...((isOpenSidebar === false) && {
    //     padding: 0,
    //     flexDirection: "column",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     maxWidth: 70,
    //     height: 60,
    //     borderRadius: theme.spacing(1),
    //     ...((isSelected === true) && {
    //         backgroundColor: alpha(theme.palette.brand["blue-700"], .2)

    //     }),
    //     "& .MuiListItemIcon-root": {
    //         minWidth: "0px",
    //         height: "50%",
    //         alignItems: "center",
    //         "& svg": {
    //             width: "18px",
    //             height: "18px",
    //             ...((isSelected === true) && {
    //                 color: theme.palette.brand.black[700]
    //             })
    //         }
    //     },
    //     "& .MuiListItemText-root": {
    //         fontSize: ".67rem",
    //         fontWeight: 500,
    //         height: "50%",
    //         ...((isSelected === true) && {
    //             color: theme.palette.brand.black[700],
    //         })
    //     },

    // })
    padding: 0,
    maxWidth: "100%",
    "& .small-item": {
        alignItems: "center",
        width: "100%",
        padding: `12px 8px`,
        borderRadius: theme.spacing(1),
        transition: "all .2s ease-in-out",
        ...((isSelected === true) && {
            backgroundColor: alpha(theme.palette.brand["blue-700"], .1)
        }),
        "& svg": {
            width: "20px",
            height: "20px",
            strokeWidth: 2.2
        },
        "& span": {
            fontSize: ".75rem",
            fontWeight: 500,
        }
    }
}))

interface Props {
    label: string
    icon: ReactNode
    isOpenSidebar?: boolean
    isSelected?: boolean
    onClickNavigate?: () => void
}

const MenuItem: FC<Props> = ({ isOpenSidebar = false, isSelected = false, label, icon, onClickNavigate }) => {
    return (
        <ItemButton isOpenSidebar={isOpenSidebar} isSelected={isSelected} disableTouchRipple onClick={onClickNavigate} >
            {(isOpenSidebar === false) && (
                <>
                    <Stack className="small-item" >
                        {icon}
                        <Box component={"span"} >
                            {label}
                        </Box>
                    </Stack>
                </>
            )}
        </ItemButton>
    )
}

export default MenuItem