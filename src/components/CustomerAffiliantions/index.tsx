import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Radio,
    FormControl,
    FormHelperText,
    styled,
    Box
} from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import affiliations from "./affiliations.json"
import type { FC } from "react"


const TableWrapper = styled(Box)(() => {
    return {
        "& table": {
            border: "none",
            "& th, & td": {
                border: "none",
            },
            "& thead th": {
                padding: "0px",
                paddingBottom: "8px",
            },
            "& tbody td": {
                padding: "0px"
            },
        },
    }
})

interface Props {
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    error?: boolean
    helperText?: string
}

const CustomerAffiliations: FC<Props> = ({
    isControlled = false,
    control,
    error,
    helperText,
}) => {
    const renderTable = () => (
        <TableWrapper>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: "bold" }}>Questions</TableCell>
                        <TableCell align="center" sx={{ fontWeight: "bold", width: 80 }}>Yes</TableCell>
                        <TableCell align="center" sx={{ fontWeight: "bold", width: 80 }}>No</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {affiliations.map((item) => (
                        <TableRow key={item.value}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell align="center">
                                {isControlled ? (
                                    <Controller
                                        name={item.value}
                                        control={control}
                                        render={({ field }) => (
                                            <Radio
                                                checked={field.value === true}
                                                onChange={() => field.onChange(true)}
                                            />
                                        )}
                                    />
                                ) : (
                                    <Radio />
                                )}
                            </TableCell>
                            <TableCell align="center">
                                {isControlled ? (
                                    <Controller
                                        name={item.value}
                                        control={control}
                                        render={({ field }) => (
                                            <Radio
                                                checked={field.value === false}
                                                onChange={() => field.onChange(false)}
                                            />
                                        )}
                                    />
                                ) : (
                                    <Radio />
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableWrapper>
    )

    return (
        <FormControl error={error} fullWidth>
            {renderTable()}
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    )
}

export default CustomerAffiliations