import { Stack } from "@mui/material"
import { MonthEndStatementsSection } from "./MonthEndStatementsSection"
import { AccountDocumentsSection } from "./AccountDocumentsSection"
import { FeesChargesSection } from "./FeesChargesSection"
import { SpecialInstructionsSection } from "./SpecialInstructionsSection"
import { AccountActionsFooter } from "./AccountActionsFooter"

interface AccountProfileSecondPartProps {
    monthEndStatements: {
        customerOnlineAccess: boolean
        retailDealerPrintout: boolean
    }
    accountDocuments: {
        completedDocsAttached: boolean
        submittingElectronically: boolean
    }
    feesCharges: {
        feePurchase: string
        feeSales: string
    }
    specialInstructions: string
    onCustomerOnlineAccessChange: (checked: boolean) => void
    onRetailDealerPrintoutChange: (checked: boolean) => void
    onCompletedDocsChange: (checked: boolean) => void
    onSubmittingElectronicallyChange: (checked: boolean) => void
    onFeePurchaseChange: (value: string) => void
    onFeeSalesChange: (value: string) => void
    onInstructionsChange: (value: string) => void
    onViewDocuments: () => void
    onDownloadDocuments: () => void
}

export const AccountProfileSecondPart = ({
    monthEndStatements,
    accountDocuments,
    feesCharges,
    specialInstructions,
    onCustomerOnlineAccessChange,
    onRetailDealerPrintoutChange,
    onCompletedDocsChange,
    onSubmittingElectronicallyChange,
    onFeePurchaseChange,
    onFeeSalesChange,
    onInstructionsChange,
    onViewDocuments,
    onDownloadDocuments,
}: AccountProfileSecondPartProps) => (
    <Stack spacing={4} mt={4}>
        <MonthEndStatementsSection
            customerOnlineAccess={monthEndStatements.customerOnlineAccess}
            retailDealerPrintout={monthEndStatements.retailDealerPrintout}
            onCustomerOnlineAccessChange={onCustomerOnlineAccessChange}
            onRetailDealerPrintoutChange={onRetailDealerPrintoutChange}
        />

        <AccountDocumentsSection
            completedDocsAttached={accountDocuments.completedDocsAttached}
            submittingElectronically={accountDocuments.submittingElectronically}
            onCompletedDocsChange={onCompletedDocsChange}
            onSubmittingElectronicallyChange={onSubmittingElectronicallyChange}
        />

        <FeesChargesSection
            feePurchase={feesCharges.feePurchase}
            feeSales={feesCharges.feeSales}
            onFeePurchaseChange={onFeePurchaseChange}
            onFeeSalesChange={onFeeSalesChange}
        />

        <SpecialInstructionsSection
            instructions={specialInstructions}
            onInstructionsChange={onInstructionsChange}
        />

        <AccountActionsFooter
            onViewDocuments={onViewDocuments}
            onDownloadDocuments={onDownloadDocuments}
        />
    </Stack>
)
