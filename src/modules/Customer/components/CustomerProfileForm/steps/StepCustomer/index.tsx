
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import NamePrefixSearch from "@/components/NamePrefixSearch"
import TextField from "@/components/TextField"

const StepCustomer = () => {
    return (
        <>
            <Stack spacing={4} >
                <Grid container spacing={2} >
                    <Grid size={12} >
                        <Subtitle
                            label="Personal data"
                            description="As it appears on your government-issued photo ID"
                        />
                    </Grid>
                    <Grid size={1.5} >
                        <NamePrefixSearch />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField label="First Name" />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField label="Middle Name" />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField label="Last Name" />
                    </Grid>
                </Grid>
                <Grid container spacing={2} >
                    <Grid size={12} >
                        <Subtitle
                            label="Date of Birth"
                            description="You must be at least 18 years old"
                        />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField label="Date of Birth" />
                    </Grid>
                </Grid>
            </Stack>
        </>
    )
}

export default StepCustomer