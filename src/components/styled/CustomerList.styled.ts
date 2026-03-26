import { styled } from "@mui/material/styles";
import {
    TableHead,
    TableRow,
    Chip,
    ButtonGroup,
    Box,
} from "@mui/material";

export const StyledTableHead = styled(TableHead)(() => ({
    backgroundColor: "#F5F5F5",
    "& .MuiTableCell-root": {
        color: "#666666",
        fontSize: "13px",
        fontWeight: 500,
        padding: "12px 16px",
        borderBottom: "none",
    },
}));

export const StyledTableRow = styled(TableRow)(() => ({
    backgroundColor: "#FFFFFF",
    "&:hover": {
        backgroundColor: "#FAFAFA",
    },
    "& .MuiTableCell-root": {
        borderBottom: "1px solid #F0F0F0",
        padding: "16px",
        fontSize: "14px",
        color: "#333333",
    },
}));

export const StyledStatusChip = styled(Chip)<{ status: string }>(
    ({ status }) => ({
        borderRadius: "16px",
        fontSize: "12px",
        fontWeight: 500,
        height: "24px",
        padding: "0 8px",
        ...(status === "Active" && {
            backgroundColor: "#E8F5E9",
            color: "#2E7D32",
        }),
        ...(status === "Pending" && {
            backgroundColor: "#FFF3E0",
            color: "#EF6C00",
        }),
    })
);

export const StyledActionButtonGroup = styled(ButtonGroup)(() => ({
    borderRadius: "4px",
    overflow: "hidden",
    "& .MuiButtonGroup-grouped": {
        borderRadius: "0",
        fontSize: "12px",
        fontWeight: 500,
        textTransform: "none",
        padding: "4px 12px",
        minWidth: "70px",
        border: "1px solid #E0E0E0",
        color: "#424242",
        backgroundColor: "transparent",
        margin: 0,
        "&:hover": {
            backgroundColor: "#F5F5F5",
            borderColor: "#BDBDBD",
        },
        "&:first-of-type": {
            borderTopLeftRadius: "4px",
            borderBottomLeftRadius: "4px",
        },
        "&:last-of-type": {
            borderTopRightRadius: "4px",
            borderBottomRightRadius: "4px",
        },
    },
    "& button": {
        borderRadius: "0",
        fontSize: "12px",
        fontWeight: 500,
        textTransform: "none",
        padding: "4px 12px",
        minWidth: "70px",
        border: "1px solid #E0E0E0",
        borderRight: "none",
        color: "#424242",
        backgroundColor: "transparent",
        cursor: "pointer",
        fontFamily: "inherit",
        "&:hover": {
            backgroundColor: "#F5F5F5",
        },
        "&:first-of-type": {
            borderTopLeftRadius: "4px",
            borderBottomLeftRadius: "4px",
        },
        "&:last-of-type": {
            borderTopRightRadius: "4px",
            borderBottomRightRadius: "4px",
            borderRight: "1px solid #E0E0E0",
        },
    },
}));

export const PaginationContainer = styled(Box)(() => ({
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: "16px",
    borderTop: "1px solid #F0F0F0",
    fontSize: "13px",
    color: "#666666",
}));

export const PaginationText = styled("span")(() => ({
    marginRight: "24px",
}));

export const PaginationArrows = styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    "& svg": {
        cursor: "pointer",
        color: "#666666",
        "&:hover": {
            color: "#333333",
        },
        "&.disabled": {
            color: "#CCCCCC",
            cursor: "not-allowed",
        },
    },
}));
