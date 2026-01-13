import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import NamePrefixSearch from "@/components/NamePrefixSearch"
import TextField from "@/components/TextField"
import { useCustomerProfileForm } from "../../hooks/useCustomerProfileForm"
import Form from "@component/Form"
import DatePicker from "@component/DatePicker"
import { legalAge } from "@util/validation"

const StepCustomer = () => {
    const { control, errors, handleStepCustomerSubmit } = useCustomerProfileForm()

    return (
        <Form id="onboarding-form" onSubmit={handleStepCustomerSubmit}>
            <Stack spacing={4} >
                <Grid container spacing={2} >
                    <Grid size={12} >
                        <Subtitle
                            label="Personal data"
                            description="As it appears on your government-issued photo ID"
                        />
                    </Grid>
                    <Grid size={1.5} >
                        <NamePrefixSearch
                            isControlled
                            control={control}
                            controllerName="prefix"
                        />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField
                            label="First Name"
                            isControlled
                            control={control}
                            controllerName="first_name"
                            error={Boolean(errors.first_name)}
                            helperText={errors.first_name?.message}
                        />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField
                            label="Middle Name"
                            isControlled
                            control={control}
                            controllerName="middle_name"
                            error={Boolean(errors.middle_name)}
                            helperText={errors.middle_name?.message}
                        />
                    </Grid>
                    <Grid size={3.5} >
                        <TextField
                            label="Last Name"
                            isControlled
                            control={control}
                            controllerName="last_name"
                            error={Boolean(errors.last_name)}
                            helperText={errors.last_name?.message}
                        />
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
                        <DatePicker
                            label="Date of Birth"
                            isControlled
                            control={control}
                            controllerName="date_birth"
                            error={Boolean(errors.date_birth)}
                            helperText={errors.date_birth?.message}
                            maxDate={legalAge.getInitialDate()}
                        />
                    </Grid>
                </Grid>
            </Stack>
        </Form>
    )
}

export default StepCustomer