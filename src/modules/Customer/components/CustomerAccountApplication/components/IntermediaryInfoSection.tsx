import { Box, Grid, Typography } from "@mui/material"
import InfoTable from "./InfoTable"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"

interface IntermediaryInfoSectionProps {
    clientData: TransformedAccountStatusById
}

const IntermediaryInfoSection = ({ clientData }: IntermediaryInfoSectionProps) => {
    const broker = clientData.broker_information

    if (!broker) {
        return null
    }

    return (
        <Box>
            <Typography variant="body1" fontWeight="bold" sx={{ mb: 2 }}>
                2. Intermediary Information
            </Typography>

            <Grid container spacing={3}>
                <Grid size={6}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                            mb: 1,
                            textTransform: "capitalize",
                            fontWeight: 500,
                        }}
                    >
                        Intermediary
                    </Typography>
                    <InfoTable
                        rows={[
                            { label: "Legal Name", value: broker.intermediary.legal_name },
                            { label: "Registration Number", value: broker.intermediary.registration_number },
                            { label: "Jurisdiction", value: broker.intermediary.jurisdiction },
                        ]}
                    />

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                            mt: 2,
                            mb: 1,
                            textTransform: "capitalize",
                            fontWeight: 500,
                        }}
                    >
                        Primary Contact Person
                    </Typography>
                    <InfoTable
                        rows={[
                            { label: "Name", value: broker.primary_contact.name },
                            { label: "Title", value: broker.primary_contact.title },
                            { label: "Email", value: broker.primary_contact.email },
                            { label: "Phone", value: broker.primary_contact.phone },
                        ]}
                    />
                </Grid>

                <Grid size={6}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                            mb: 1,
                            textTransform: "capitalize",
                            fontWeight: 500,
                        }}
                    >
                        Business Address
                    </Typography>
                    <InfoTable
                        rows={[
                            { label: "Address 1", value: broker.business_address.address1 },
                            { label: "Address 2", value: broker.business_address.address2 },
                            { label: "City", value: broker.business_address.city },
                            { label: "State / Province", value: broker.business_address.state },
                            { label: "Zip/Postal Code", value: broker.business_address.zip_code },
                            { label: "Country", value: broker.business_address.country },
                        ]}
                    />
                </Grid>
            </Grid>
        </Box>
    )
}

export default IntermediaryInfoSection
