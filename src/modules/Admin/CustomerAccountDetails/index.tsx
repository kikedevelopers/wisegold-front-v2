import { Container, Box } from "@mui/material"
import { TabContext, TabPanel, TabList } from "@mui/lab"
import { useState, useMemo } from "react"
import Tab from "@mui/material/Tab"
import { useCustomerAccountDetails } from "./hooks/useCustomerAccountDetails"
import { useLivePrices } from "./hooks/useLivePrices"
import { LoadingState } from "./components/LoadingState"
import { ErrorState } from "./components/ErrorState"
import { EmptyAccountsState } from "./components/EmptyAccountsState"
import { AccountHeader } from "./components/AccountHeader"
import { PortfolioSection } from "./components/PortfolioSection"
import PortfolioTab from "./components/Portfolio"
import AccountTransactions from "./components/AccountTransactions"
import DepositInterestCredit from "./components/DepositInterestCredit"

const AdminCustomerAccountDetails = () => {
    const [activeTab, setActiveTab] = useState("portfolio")
    const {
        clientDetails,
        transactionDetails,
        simpleBalance,
        isLoadingClient,
        isErrorClient,
        isLoadingTransaction,
        isErrorTransaction,
        accountIdFromQuery,
        setAccountId,
    } = useCustomerAccountDetails()

    const { data: livePricesData } = useLivePrices()

    const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
        setActiveTab(newValue)
    }

    const tabs = [
        {
            value: "portfolio",
            label: "Portfolio",
            subtitle: "Account Summary",
        },
        {
            value: "transactions",
            label: "Account Transactions",
            subtitle: "Clearing details / Current Balance",
        },
        {
            value: "deposit",
            label: "Deposit Interest Credit",
            subtitle: "Account Summary",
        },
    ]

    const availableBalance = useMemo(() => {
        return simpleBalance?.lastTransactionBalance.USD ?? 0
    }, [simpleBalance])

    const metalPrices = useMemo(() => {
        const metals = ["AU", "AG", "PT", "PD"] as const
        return metals.flatMap((symbol) => {
            const priceDetail = livePricesData?.data.prices[symbol]
            if (!priceDetail) return []
            return [{
                symbol,
                name: symbol,
                price: priceDetail.LiveValue,
                timestamp: priceDetail.LiveTimestamp,
            }]
        })
    }, [livePricesData])

    if (isLoadingClient) {
        return <LoadingState />
    }

    if (isErrorClient || !clientDetails) {
        return <ErrorState message="Error al cargar los detalles del cliente. Por favor, intenta nuevamente." />
    }

    if (clientDetails.accounts.length === 0) {
        return <EmptyAccountsState />
    }

    if (isLoadingTransaction || !accountIdFromQuery) {
        return <LoadingState />
    }

    if (isErrorTransaction || !transactionDetails) {
        return <ErrorState message="Error al cargar los detalles de la cuenta. Por favor, intenta nuevamente." />
    }

    const activeEmail = clientDetails.emails.find((e) => e.is_active)?.email || "N/A"

    return (
        <Container maxWidth="xl" disableGutters>
            <AccountHeader
                clientName={clientDetails.username}
                clientEmail={activeEmail}
                assignment={transactionDetails.assignment}
                accounts={clientDetails.accounts.map((acc) => ({
                    account_id: acc.account_id,
                    account_number: acc.account_number,
                    account_type: acc.account_type,
                }))}
                selectedAccountId={accountIdFromQuery}
                onAccountChange={setAccountId}
            />
            <PortfolioSection
                availableBalance={availableBalance}
                portfolio={transactionDetails.portfolio}
                metalPrices={metalPrices}
                accountId={accountIdFromQuery}
                currency="usd"
            />
            <Box sx={{ mt: 2 }}>
                <TabContext value={activeTab}>
                    <Box
                        sx={{
                            width: "100%",
                            position: "relative",
                            overflowX: "unset",
                            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
                        }}
                    >
                        <TabList
                            onChange={handleTabChange}
                            sx={{
                                minHeight: 48,
                                "& .MuiTabs-flexContainer": {
                                    gap: 4,
                                },
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "#1a1a4e",
                                    height: 3,
                                    borderRadius: "3px 3px 0 0",
                                },
                            }}
                        >
                            {tabs.map((tab) => (
                                <Tab
                                    key={tab.value}
                                    value={tab.value}
                                    label={
                                        <Box sx={{ textAlign: "left" }}>
                                            <Box
                                                sx={{
                                                    fontSize: "0.875rem",
                                                    fontWeight: activeTab === tab.value ? 600 : 500,
                                                    color: activeTab === tab.value ? "#1a1a4e" : "#6b7280",
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                {tab.label}
                                            </Box>
                                            <Box
                                                sx={{
                                                    fontSize: "0.75rem",
                                                    color: "#9ca3af",
                                                    fontWeight: 400,
                                                    lineHeight: 1.4,
                                                    mt: 0.25,
                                                }}
                                            >
                                                {tab.subtitle}
                                            </Box>
                                        </Box>
                                    }
                                    sx={{
                                        minWidth: 160,
                                        padding: "12px 0",
                                        textTransform: "none",
                                        opacity: 1,
                                    }}
                                />
                            ))}
                        </TabList>
                    </Box>

                    <TabPanel value="portfolio" sx={{ p: 0, pt: 2 }}>
                        <PortfolioTab accountId={accountIdFromQuery} transactionDetails={transactionDetails} />
                    </TabPanel>

                    <TabPanel value="transactions" sx={{ p: 0, pt: 2 }}>
                        <AccountTransactions metals_transactions={transactionDetails.metals_transactions} />
                    </TabPanel>

                    <TabPanel value="deposit" sx={{ p: 0, pt: 2 }}>
                        <DepositInterestCredit accountId={accountIdFromQuery} />
                    </TabPanel>
                </TabContext>
            </Box>
        </Container>
    )
}

export default AdminCustomerAccountDetails
