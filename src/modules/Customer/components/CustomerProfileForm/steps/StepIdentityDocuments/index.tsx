import TextField from "@component/TextField"
import { Grid, Stack } from "@mui/material"

const StepIdentityDocuments = () => {
    return (
        <>
            <Grid container >
                <Grid size={8} >
                    <Stack direction={"row"} gap={2} mb={2} >
                        <TextField />
                        <TextField />
                    </Stack>
                    <Stack direction={"row"} gap={2} >
                        <TextField />
                        <TextField />
                    </Stack>
                    <Stack>

                    </Stack>
                </Grid>
            </Grid>
        </>
    )
}

export default StepIdentityDocuments