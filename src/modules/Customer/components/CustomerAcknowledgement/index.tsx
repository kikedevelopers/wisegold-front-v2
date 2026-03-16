import { useMemo, useState } from "react"
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Typography,
} from "@mui/material"
import { ArrowRightIcon, DownloadIcon } from "lucide-react"
import { PDFViewer } from "@react-pdf/renderer"
import SignatureInput from "@component/SignatureInput"
import { useCustomerAcknowledgementForm } from "./hooks/useCustomerAcknowledgementForm"
import type { AcknowledgementSignatureSchemaType } from "./schemas/acknowledgement.schema"
import type { AccountTypeValue } from "@/utils/account_types"
import AcknowledgementPDF from "./components/AcknowledgementPDF"
import { useAcknowledgementPDF } from "./components/AcknowledgementPDF/useAcknowledgementPDF"
import type { AcknowledgementPDFData } from "./components/AcknowledgementPDF/types"
import dayjs from "dayjs"

interface CustomerAcknowledgementProps {
    accountType: AccountTypeValue
    onSign: (data: AcknowledgementSignatureSchemaType) => void
    sectionsOrder?: ("statements" | "agreements")[]
}

const DEFAULT_SECTIONS_ORDER: ("statements" | "agreements")[] = ["statements", "agreements"]

const CustomerAcknowledgement = ({
    accountType,
    onSign,
    sectionsOrder = DEFAULT_SECTIONS_ORDER,
}: CustomerAcknowledgementProps) => {
    const [showPdfPreview, setShowPdfPreview] = useState(false)
    const [signatureForPreview, setSignatureForPreview] = useState<{ name: string; ip: string } | null>(null)

    const {
        form,
        handleFormSubmit,
        isLoading,
        statements,
        agreements,
        clientData,
        accountTypeInfo,
    } = useCustomerAcknowledgementForm({ accountType, onSign })

    const { control, formState: { errors }, watch } = form
    const currentSignature = watch("signature")
    const currentIp = watch("ip_address")

    const pdfData: AcknowledgementPDFData | null = useMemo(() => {
        if (!clientData || !accountTypeInfo) return null

        return {
            accountType,
            accountTypeLongName: accountTypeInfo.long_name,
            accountTypeDescription: accountTypeInfo.lines_description,
            clientInfo: {
                full_name: clientData.full_name,
                email: clientData.email,
                phone_number: clientData.phone_number,
                country_resident: clientData.country_resident,
                state_province: clientData.state_province,
                city: clientData.city,
                address: clientData.address,
                zip_code: clientData.zip_code,
            },
            statements,
            agreements,
            signature: {
                name: signatureForPreview?.name || currentSignature || "",
                ip_address: signatureForPreview?.ip || currentIp || "",
                timestamp: dayjs().format("MMMM D, YYYY [at] HH:mm:ss") + " NY/United States",
            },
        }
    }, [clientData, accountTypeInfo, accountType, statements, agreements, currentSignature, currentIp, signatureForPreview])

    const { downloadPDF, isGenerating } = useAcknowledgementPDF(pdfData)

    const handlePreviewPDF = () => {
        setSignatureForPreview({ name: currentSignature, ip: currentIp })
        setShowPdfPreview(true)
    }

    if (isLoading) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <CircularProgress />
            </Container>
        )
    }

    const renderSection = (sectionType: "statements" | "agreements") => {
        if (sectionType === "statements") {
            return (
                <Box key="statements">
                    <Typography variant="subtitle1" fontSize={"1rem"} fontWeight="bold" textAlign="left" mb={2}>
                        Customer herein Acknowledges that:
                    </Typography>
                    <Box component="ol" sx={{ pl: 3, m: 0 }}>
                        {statements.map((statement, index) => (
                            <Typography
                                component="li"
                                key={index}
                                variant="body2"
                                fontSize={".8rem"}
                                sx={{ mb: 1, lineHeight: 1.6 }}
                            >
                                {statement}
                            </Typography>
                        ))}
                    </Box>
                </Box>
            )
        }

        return (
            <Box key="agreements">
                <Typography variant="subtitle1" fontSize={"1rem"} fontWeight="bold" textAlign="left" mb={2}>
                    By submitting this document electronically, you are:
                </Typography>
                <Box component="ol" sx={{ pl: 3, m: 0 }}>
                    {agreements.map((agreement, index) => (
                        <Typography
                            component="li"
                            key={index}
                            variant="body2"
                            fontSize={".8rem"}
                            sx={{ mb: 1, lineHeight: 1.6 }}
                        >
                            {agreement}
                        </Typography>
                    ))}
                </Box>
            </Box>
        )
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box
                sx={{
                    p: 4,
                    bgcolor: "background.paper",
                }}
            >
                <Stack spacing={6}>
                    <Stack alignItems="left" spacing={1}>
                        <Box
                            component="img"
                            src="/src/assets/wisegold-logo2.svg"
                            alt="WiseGold Logo"
                            sx={{ width: 160 }}
                        />
                        <Typography variant="h6" fontSize={"1rem"} fontWeight="bold">
                            Customer Acknowledgement
                        </Typography>
                    </Stack>

                    {sectionsOrder[0] === "statements" && renderSection("statements")}

                    <Stack alignItems="center" spacing={3}>
                        <Box textAlign={"center"} sx={{ "& p": { lineHeight: 1.2 } }} >
                            <Typography variant="subtitle1" fontWeight="bold">
                                Account Owner
                            </Typography>
                            <Typography variant="body1" fontSize={".9rem"} >
                                {accountTypeInfo?.long_name}
                            </Typography>
                        </Box>
                        <Stack spacing={0.5} alignItems="center" >
                            {accountTypeInfo?.lines_description.map((line, index) => (
                                <Typography
                                    key={index}
                                    variant="body2"
                                    color="text.secondary"
                                    textAlign="center"
                                    sx={{ lineHeight: 1.4 }}
                                >
                                    {line}
                                </Typography>
                            ))}
                        </Stack>
                    </Stack>

                    <Stack alignItems="center" width="100%">
                        <TableContainer
                            component={Box}
                            sx={{
                                maxWidth: 600,
                                width: "100%",
                                borderRadius: 2,
                                overflow: "hidden",
                                backgroundColor: "#F0F1F5",
                                border: "1px solid #D1D5DB",
                            }}
                        >
                            <Table size="small">
                                <TableBody>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", width: "42%", border: "none" }}>
                                            Full Name
                                        </TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.full_name}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>Email</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.email}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>Phone Number</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.phone_number}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>Country Resident</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.country_resident}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>State / Province</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.state_province}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>City</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.city}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "1px solid #D1D5DB", py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>Address</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.address}</TableCell>
                                    </TableRow>
                                    <TableRow sx={{ "& .MuiTableCell-root": { py: 1.5, px: 3 } }}>
                                        <TableCell sx={{ color: "#6B7280", border: "none" }}>Zip Code</TableCell>
                                        <TableCell sx={{ textAlign: "right", color: "#1F2937", border: "none", fontWeight: 500 }}>{clientData?.zip_code}</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Stack>


                    {sectionsOrder[1] === "agreements" && renderSection("agreements")}


                    <Stack alignItems="center" spacing={3}>
                        <Typography variant="body2" textAlign="center" >
                            In order to complete and submit this document, you must acknowledge your agreement to the terms above:
                        </Typography>

                        <Box component="form" onSubmit={handleFormSubmit} >
                            <Stack spacing={3} alignItems="center" mt={6} >
                                <SignatureInput
                                    control={control}
                                    signatureFieldName="signature"
                                    ipFieldName="ip_address"
                                    signatureError={errors.signature?.message}
                                    ipError={errors.ip_address?.message}
                                />

                                <Stack direction="row" spacing={2}>
                                    <Button
                                        type="button"
                                        variant="outlined"
                                        onClick={handlePreviewPDF}
                                        startIcon={<DownloadIcon size={18} />}
                                        disabled={isGenerating}
                                    >
                                        Preview PDF
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outlined"
                                        onClick={downloadPDF}
                                        startIcon={<DownloadIcon size={18} />}
                                        disabled={isGenerating || !pdfData}
                                    >
                                        Download PDF
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        endIcon={<ArrowRightIcon size={18} />}
                                    >
                                        Sign Acknowledgement
                                    </Button>
                                </Stack>
                            </Stack>
                        </Box>
                    </Stack>

                    {showPdfPreview && pdfData && (
                        <Box sx={{ mt: 4, height: 600, border: 1, borderColor: "divider", borderRadius: 2 }}>
                            <PDFViewer width="100%" height="100%" style={{ border: "none" }}>
                                <AcknowledgementPDF data={pdfData} />
                            </PDFViewer>
                        </Box>
                    )}
                </Stack>
            </Box>

        </Container>
    )
}

export default CustomerAcknowledgement
