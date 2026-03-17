import { useRef } from "react"
import { Box, CircularProgress, Container, Grid, Stack } from "@mui/material"
import { useSearchParams } from "react-router"
import { useClientData } from "@module/Customer/hooks/useClientData"
import type { AccountTypeValue } from "@/utils/account_types"
import DocumentHeader from "./components/DocumentHeader"
import UserInfoCard from "./components/UserInfoCard"
import PersonalInfoTable from "./components/PersonalInfoTable"
import FinancialInfoTable from "./components/FinancialInfoTable"
import InvestmentExperienceSection from "./components/InvestmentExperienceSection"
import SourceOfFundsSection from "./components/SourceOfFundsSection"
import ContactInfoTable from "./components/ContactInfoTable"
import EmploymentInfoTable from "./components/EmploymentInfoTable"
import AffiliationsTable from "./components/AffiliationsTable"
import MasterAgreementDocument from "./components/MasterAgreementDocument"
import IntermediaryInfoSection from "./components/IntermediaryInfoSection"
import IntermediaryAuthorityDocument from "./components/IntermediaryAuthorityDocument"
import CustomerAccountSynopsis from "./components/CustomerAccountSynopsis"
import SignatureSection from "./components/SignatureSection"

interface CustomerAccountApplicationProps {
    accountType: AccountTypeValue
    accountNumber?: string
}

const CustomerAccountApplication = ({
    accountType,
    accountNumber,
}: CustomerAccountApplicationProps) => {
    const [searchParams] = useSearchParams()
    const accountId = searchParams.get("accountId")

    const { data: clientData, isLoading } = useClientData(accountId)

    const masterAgreementRef = useRef<HTMLDivElement>(null)
    const intermediaryAuthorityRef = useRef<HTMLDivElement>(null)
    const customerAccountSynopsisRef = useRef<HTMLDivElement>(null)

    if (isLoading) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <CircularProgress />
            </Container>
        )
    }

    if (!clientData) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                Unable to load client data
            </Container>
        )
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ bgcolor: "background.paper" }}>
                <Stack spacing={4}>
                    <DocumentHeader />

                    <Grid container spacing={3}>
                        <Grid size={6}>
                            <Stack spacing={4}>
                                <UserInfoCard
                                    fullName={clientData.full_name}
                                    accountType={accountType}
                                    accountNumber={accountNumber}
                                />
                                <PersonalInfoTable clientData={clientData} />
                                <FinancialInfoTable clientData={clientData} />
                                <InvestmentExperienceSection clientData={clientData} />
                                <SourceOfFundsSection clientData={clientData} />
                            </Stack>
                        </Grid>

                        <Grid size={6}>
                            <Stack spacing={4}>
                                <ContactInfoTable clientData={clientData} />
                                <EmploymentInfoTable clientData={clientData} />
                            </Stack>
                        </Grid>

                        <Grid size={12}>
                            <AffiliationsTable clientData={clientData} />
                        </Grid>
                    </Grid>

                    <MasterAgreementDocument
                        clientData={clientData}
                        checkboxRef={masterAgreementRef}
                    />

                    <IntermediaryInfoSection clientData={clientData} />

                    <IntermediaryAuthorityDocument
                        clientData={clientData}
                        checkboxRef={intermediaryAuthorityRef}
                    />

                    <CustomerAccountSynopsis
                        clientData={clientData}
                        checkboxRef={customerAccountSynopsisRef}
                    />

                    <SignatureSection
                        checkboxRefs={{
                            masterAgreement: masterAgreementRef,
                            intermediaryAuthority: intermediaryAuthorityRef,
                            customerAccountSynopsis: customerAccountSynopsisRef,
                        }}
                    />
                </Stack>
            </Box>
        </Container>
    )
}

export default CustomerAccountApplication
