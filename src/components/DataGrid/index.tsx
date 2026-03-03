import { type FC, type ComponentProps } from "react"
import { alpha, styled, type SxProps, type Theme } from "@mui/material"
import { DataGrid as MuiDataGrid, type GridColDef } from "@mui/x-data-grid"

const StyledDataGrid = styled(MuiDataGrid)(({ theme }) => ({
    border: "none",
    borderRadius: 0,

    "& .MuiDataGrid-topContainer": {
        borderBottom: `1px solid ${theme.palette.divider}`,
        "& .MuiDataGrid-columnHeader": {
            backgroundColor: "transparent",
            borderRadius: 0,
            height: "40px !important",
            outline: "none !important",
            "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 500,
                fontSize: "0.75rem",
                color: theme.palette.text.secondary,
            },
            "& .MuiDataGrid-iconButtonContainer": {
                visibility: "visible",
                width: "auto",
                "& .MuiButtonBase-root": {
                    opacity: 0.5,
                },
            },
            "& .MuiDataGrid-menuIcon": {
                visibility: "visible",
                width: "auto",
            },
        },
    },

    "& .MuiDataGrid-row:nth-of-type(even)": {
        backgroundColor: alpha(theme.palette.divider, 0.03),
    },
    "& .MuiDataGrid-row:nth-of-type(odd)": {
        backgroundColor: "transparent",
    },
    "& .MuiDataGrid-row": {
        cursor: "pointer",
        fontSize: "0.85rem",
    },

    "& .MuiDataGrid-footerContainer": {
        backgroundColor: "transparent",
        borderTop: `1px solid ${theme.palette.divider}`,
    },
}))

type MuiDataGridProps = ComponentProps<typeof MuiDataGrid>

export interface DataGridProps
    extends Pick<
        MuiDataGridProps,
        | "onCellClick"
        | "onRowClick"
        | "getRowId"
        | "loading"
        | "pageSizeOptions"
        | "hideFooter"
        | "rowHeight"
        | "disableRowSelectionOnClick"
    > {
    columns: GridColDef[]
    rows?: unknown[]
    checkboxSelection?: boolean
    sx?: SxProps<Theme>
    pageSize?: number
}

const DataGrid: FC<DataGridProps> = ({
    columns,
    rows = [],
    checkboxSelection = false,
    sx,
    getRowId,
    loading = false,
    pageSizeOptions = [10, 20, 50],
    pageSize = 20,
    hideFooter = false,
    rowHeight = 75,
    disableRowSelectionOnClick = true,
    ...rest
}) => {
    return (
        <StyledDataGrid
            hideFooter={hideFooter}
            loading={loading}
            sx={sx}
            rowHeight={rowHeight}
            getRowId={getRowId ?? ((row: Record<string, unknown>) => row?.id || row?._id)}
            checkboxSelection={checkboxSelection}
            rows={rows}
            columns={columns}
            disableRowSelectionOnClick={disableRowSelectionOnClick}
            getRowClassName={(params) =>
                params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
            }
            initialState={{
                pagination: { paginationModel: { pageSize } },
            }}
            pageSizeOptions={pageSizeOptions}
            disableColumnResize
            density="compact"
            slotProps={{
                filterPanel: {
                    filterFormProps: {
                        logicOperatorInputProps: {
                            variant: "outlined",
                            size: "small",
                        },
                        columnInputProps: {
                            variant: "outlined",
                            size: "small",
                            sx: { mt: "auto" },
                        },
                        operatorInputProps: {
                            variant: "outlined",
                            size: "small",
                            sx: { mt: "auto" },
                        },
                        valueInputProps: {
                            InputComponentProps: {
                                variant: "outlined",
                                size: "small",
                            },
                        },
                    },
                },
            }}
            {...rest}
        />
    )
}

export default DataGrid
