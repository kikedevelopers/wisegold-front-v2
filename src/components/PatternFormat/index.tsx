import TextField from '@component/TextField';
import { type TextFieldProps } from '@mui/material'
import { type FC } from 'react'
import { PatternFormat as PatternFormatRNF, type PatternFormatProps } from 'react-number-format'

type CustomPatternFormatProps = Omit<PatternFormatProps, 'customInput' | 'size'> & {
    customInput?: typeof TextField;
} & Omit<TextFieldProps, 'variant'>;

const PatternFormat: FC<CustomPatternFormatProps> = (props) => {

    return (
        <>
            <PatternFormatRNF
                customInput={TextField}
                {...props}
            />
        </>
    )

}

export default PatternFormat