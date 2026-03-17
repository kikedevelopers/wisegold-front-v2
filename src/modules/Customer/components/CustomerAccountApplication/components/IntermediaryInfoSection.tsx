import { Box, Grid, Paper, Table, TableBody, TableCell, TableRow, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"

interface IntermediaryInfoSectionProps {
    clientData: TransformedAccountStatusById
}

interface SectionTableProps {
    title: string
    rows: { label: string; value: string }[]
}

const SectionTable = ({ title, rows }: SectionTableProps) => {
    return (
        <Paper
            variant="outlined"
            sx={{
                borderRadius: 2,
                overflow: "hidden",
                mb: 2,
            }}
        >
            <Table size="small" sx={{ borderCollapse: "collapse" }}>
                <TableBody>
                    <TableRow>
                        <TableCell
                            colSpan={2}
                            sx={{
                                backgroundColor: "#F9FAFB",
                                borderBottom: "1px solid #E5E7EB",
                                py: 1,
                                px: 2,
                                fontSize: "0.75rem",
                                fontWeight: 500,
                                color: "#6B7280",
                                textTransform: "capitalize",
                            }}
                        >
                            {title}
                        </TableCell>
                    </TableRow>
                    {rows.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell
                                sx={{
                                    width: "50%",
                                    borderBottom: index === rows.length - 1 ? "none" : "1px solid #E5E7EB",
                                    py: 1.25,
                                    px: 2,
                                    fontSize: "0.875rem",
                                    color: "#6B7280",
                                }}
                            >
                                {row.label}
                            </TableCell>
                            <TableCell
                                sx={{
                                    width: "50%",
                                    borderBottom: index === rows.length - 1 ? "none" : "1px solid #E5E7EB",
                                    py: 1.25,
                                    px: 2,
                                    fontSize: "0.875rem",
                                    color: "#1F2937",
                                    fontWeight: 500,
                                    textAlign: "right",
                                }}
                            >
                                {row.value}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Paper>
    )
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
                    <SectionTable
                        title="Intermediary"
                        rows={[
                            { label: "Legal Name", value: broker.intermediary.legal_name },
                            { label: "Registration Number", value: broker.intermediary.registration_number },
                            { label: "Jurisdiction", value: broker.intermediary.jurisdiction },
                        ]}
                    />

                    <SectionTable
                        title="Primary Contact Person"
                        rows={[
                            { label: "Name", value: broker.primary_contact.name },
                            { label: "Title", value: broker.primary_contact.title },
                            { label: "Email", value: broker.primary_contact.email },
                            { label: "Phone", value: broker.primary_contact.phone },
                        ]}
                    />
                </Grid>

                <Grid size={6}>
                    <SectionTable
                        title="Business Address"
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
