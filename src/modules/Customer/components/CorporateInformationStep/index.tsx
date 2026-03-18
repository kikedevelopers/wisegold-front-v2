import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Box, Button, Container, Grid, Typography } from "@mui/material"
import { ArrowRight } from "lucide-react"
import CountrySearch from "@component/CountrySearch"
import StateSearch from "@component/CountrySearch/components/StateSearch"
import CitySearch from "@component/CountrySearch/components/CitySearch"
import TextField from "@/components/TextField"
import {
    corporateInformationSchema,
    type CorporateInformationFormValues,
} from "./schemas/corporateInformationSchema"
import { useCustomerAcknowledgementStore } from "../CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"
import type { CountrySchemaBase, StateSchemaBase } from "@/shared/country.schema"
import { useState, useEffect } from "react"

interface CorporateInformationStepProps {
    onContinue: () => void
}

const CorporateInformationStep = ({ onContinue }: CorporateInformationStepProps) => {
    const { setCorporateInformation } = useCustomerAcknowledgementStore()
    const [selectedCountry, setSelectedCountry] = useState<CountrySchemaBase | null>(null)
    const [selectedState, setSelectedState] = useState<StateSchemaBase | null>(null)

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<CorporateInformationFormValues>({
        resolver: zodResolver(corporateInformationSchema),
        defaultValues: {
            date_incorporation: "",
            business_name: "",
            business_type: "",
            country: {
                name: "",
                alpha: "",
            },
            province: {
                name: "",
                code: "",
            },
            street_address: "",
            type_location: "",
            city: {
                name: "",
                country_code: "",
                state_code: "",
            },
            postal_code: "",
            business_phone: "",
        },
    })

    const handleSelectCountry = (country: CountrySchemaBase | null) => {
        setSelectedCountry(country)
        if (country) {
            setValue("country", {
                name: country.name,
                alpha: country.alpha_2,
            }, { shouldValidate: true })
        }
    }

    const handleSelectState = (state: StateSchemaBase | null) => {
        setSelectedState(state)
        if (state) {
            setValue("province", {
                name: state.name,
                code: state.code,
            }, { shouldValidate: true })
        }
    }

    useEffect(() => {
        setValue("date_incorporation", new Date().toISOString())
    }, [setValue])

    const onSubmit = (data: CorporateInformationFormValues) => {
        setCorporateInformation(data)
        onContinue()
    }
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                sx={{
                    p: 4,
                    bgcolor: "background.paper",
                }}
            >
                <Box
                    component="img"
                    src="/src/assets/wisegold-logo2.svg"
                    alt="WiseGold Logo"
                    sx={{ width: 160, mb: 3 }}
                />

                <Typography variant="h6" fontSize="1rem" fontWeight="bold" sx={{ mb: 4 }}>
                    Provide your corporate details:
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                    This includes the type of business or industry you work in, and the business contact information. This information may be used for verification purposes.
                </Typography>

                <Grid container spacing={3}>
                    {/* Business Name */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="Business Name"
                            isControlled
                            control={control}
                            controllerName="business_name"
                            error={!!errors.business_name}
                            helperText={errors.business_name?.message}
                        />
                    </Grid>

                    {/* City */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CitySearch
                            countryCode={selectedCountry?.alpha_2}
                            stateCode={selectedState?.code}
                            isControlled
                            control={control}
                            controllerName="city"
                            error={!!errors.city}
                            helperText={errors.city?.name?.message}
                        />
                    </Grid>

                    {/* Business Type */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="Business Type"
                            isControlled
                            control={control}
                            controllerName="business_type"
                            error={!!errors.business_type}
                            helperText={errors.business_type?.message}
                        />
                    </Grid>

                    {/* Street Address */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="Street Address"
                            isControlled
                            control={control}
                            controllerName="street_address"
                            error={!!errors.street_address}
                            helperText={errors.street_address?.message}
                        />
                    </Grid>

                    {/* Country */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CountrySearch
                            value={selectedCountry}
                            onChange={(_, option) => handleSelectCountry(option as CountrySchemaBase)}
                            error={!!errors.country}
                            helperText={errors.country?.name?.message || errors.country?.alpha?.message}
                        />
                    </Grid>

                    {/* Type Location (optional) */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="Apartment, suite, t, etc. (optional)"
                            isControlled
                            control={control}
                            controllerName="type_location"
                            error={!!errors.type_location}
                            helperText={errors.type_location?.message}
                        />
                    </Grid>

                    {/* State / Province */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <StateSearch
                            value={selectedState}
                            onChange={(_, option) => handleSelectState(option as StateSchemaBase)}
                            countryCode={selectedCountry?.alpha_2}
                            error={!!errors.province}
                            helperText={errors.province?.name?.message || errors.province?.code?.message}
                        />
                    </Grid>

                    {/* Postal Code */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            label="Zip Code / Postal Code"
                            isControlled
                            control={control}
                            controllerName="postal_code"
                            error={!!errors.postal_code}
                            helperText={errors.postal_code?.message}
                        />
                    </Grid>

                </Grid>

                {/* Continue Button */}
                <Box sx={{ mt: 4, display: "flex", justifyContent: "flex-end" }}>
                    <Button
                        type="submit"
                        variant="contained"
                        endIcon={<ArrowRight size={18} />}
                    >
                        Continue
                    </Button>
                </Box>
            </Box>
        </Container>
    )
}

export default CorporateInformationStep
