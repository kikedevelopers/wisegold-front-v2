
import { FormControl, InputLabel, Select, type SelectProps, MenuItem } from "@mui/material"
import prefixes from "./prefix.json"
import type { FC } from "react"
import { nanoid } from 'nanoid'

type Props = Omit<SelectProps, 'children'>

const NamePrefixSearch: FC<Props> = ({ label = "Prefix", value = "", ...rest }) => {
    const labelId = nanoid(8)

    return (
        <>
            <FormControl fullWidth>
                <InputLabel id={labelId}>{label}</InputLabel>
                <Select labelId={labelId} value={value} label={label} onChange={() => { }} {...rest} >
                    {prefixes.map((prefix, index) => (
                        <MenuItem key={`${prefix.id}-${index}`} value={prefix.value}>
                            {prefix.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </>
    )
}

export default NamePrefixSearch