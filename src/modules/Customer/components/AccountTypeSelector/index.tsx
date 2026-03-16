import { ArrowRight } from "lucide-react"
import { getAllAccountTypes, type AccountType, type AccountTypeValue } from "@/utils/account_types"
import JointMembersModal from "./components/JointMembersModal"
import PendingAccountModal from "./components/PendingAccountModal"
import { useAccountTypeSelector } from "./hooks/useAccountTypeSelector"
import { useAccountStatus } from "./hooks/useAccountStatus"
import { usePendingAccountModal } from "./hooks/usePendingAccountModal"
import {
    StyledContainer,
    HeaderSection,
    Title,
    Subtitle,
    CardsContainer,
    StyledCard,
    StyledCardActionArea,
    StyledCardContent,
    IconWrapper,
    CardTitle,
    ArrowButton,
    DescriptionList,
    DescriptionItem,
    Bullet,
} from "./components/StyledComponents"

// SVG icons paths
const SVG_ICONS: Record<AccountTypeValue, string> = {
    individual: "/src/assets/individual.svg",
    joint: "/src/assets/joint.svg",
    corporate: "/src/assets/corporate.svg",
}

interface AccountTypeSelectorProps {
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeSelector = ({ onSelect }: AccountTypeSelectorProps) => {
    const accountTypes = getAllAccountTypes()
    const { showJointModal, handleAccountTypeClick, handleJointModalConfirm, handleJointModalClose } =
        useAccountTypeSelector(onSelect)

    const { accountStatus } = useAccountStatus()

    const { showPendingModal, pendingAccount, handleContinueProcess, handleClosePendingModal } =
        usePendingAccountModal({
            pendingAccounts: accountStatus?.pendingAccounts || [],
            hasPendingAccounts: accountStatus?.hasPendingAccounts || false,
        })

    return (
        <StyledContainer maxWidth="xl">
            <HeaderSection>
                <Title variant="h5">Account Types</Title>
                <Subtitle variant="body1">Select the type of account do you want to apply to</Subtitle>
            </HeaderSection>

            <CardsContainer>
                {accountTypes.map((accountType) => (
                    <AccountTypeCard
                        key={accountType.value}
                        accountType={accountType}
                        onSelect={handleAccountTypeClick}
                    />
                ))}
            </CardsContainer>

            <JointMembersModal
                open={showJointModal}
                onConfirm={handleJointModalConfirm}
                onClose={handleJointModalClose}
            />

            <PendingAccountModal
                open={showPendingModal}
                pendingAccount={pendingAccount}
                onContinue={handleContinueProcess}
                onClose={handleClosePendingModal}
            />
        </StyledContainer>
    )
}

// Account Type Card Component
interface AccountTypeCardProps {
    accountType: AccountType
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeCard = ({ accountType, onSelect }: AccountTypeCardProps) => {
    return (
        <StyledCard variant="outlined">
            <StyledCardActionArea onClick={() => onSelect(accountType.value)}>
                <StyledCardContent>
                    <IconWrapper className="card-icon">
                        <img src={SVG_ICONS[accountType.value]} alt={accountType.long_name} width={160} height={160} />
                    </IconWrapper>

                    <CardTitle className="card-title" variant="h6">{accountType.long_name}</CardTitle>

                    <DescriptionList>
                        {accountType.lines_description.map((line, index) => (
                            <DescriptionItem className="card-description" key={index} variant="body2">
                                <Bullet className="card-bullet">•</Bullet>
                                {line}
                            </DescriptionItem>
                        ))}
                    </DescriptionList>

                    <ArrowButton className="card-arrow">
                        <ArrowRight size={20} />
                    </ArrowButton>
                </StyledCardContent>
            </StyledCardActionArea>
        </StyledCard>
    )
}

export default AccountTypeSelector
