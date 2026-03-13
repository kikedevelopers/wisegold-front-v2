import { Box, Card, CardActionArea, CardContent, Container, Stack, Typography, styled } from "@mui/material"
import { ArrowRight } from "lucide-react"
import { getAllAccountTypes, type AccountType, type AccountTypeValue } from "@/utils/account_types"
import JointMembersModal from "./components/JointMembersModal"
import { useAccountTypeSelector } from "./hooks/useAccountTypeSelector"
import IndividualIcon from "./icons/IndividualIcon"
import JointIcon from "./icons/JointIcon"
import CorporateIcon from "./icons/CorporateIcon"

interface AccountTypeSelectorProps {
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeSelector = ({ onSelect }: AccountTypeSelectorProps) => {
    const accountTypes = getAllAccountTypes()
    const { showJointModal, handleAccountTypeClick, handleJointModalConfirm, handleJointModalClose } =
        useAccountTypeSelector(onSelect)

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
        </StyledContainer>
    )
}

// Styled components
const StyledContainer = styled(Container)(({ theme }) => ({
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(6),
    minHeight: "100vh",
}))

const HeaderSection = styled(Stack)({
    alignItems: "center",
    marginBottom: "48px",
    marginTop: "16px",
    gap: "8px",
})

const Title = styled(Typography)({
    fontWeight: 600,
    fontSize: "1.5rem",
    color: "#1a1a1a",
    textAlign: "center",
})

const Subtitle = styled(Typography)({
    color: "#6b7280",
    fontSize: "0.875rem",
    textAlign: "center",
})

const CardsContainer = styled(Stack)(({ theme }) => ({
    flexDirection: "row",
    gap: theme.spacing(4),
    justifyContent: "center",
    alignItems: "stretch",
    flexWrap: "wrap",
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        alignItems: "center",
    },
}))

// SVG Icon mapping
const SVG_ICONS: Record<AccountTypeValue, React.FC<React.SVGProps<SVGSVGElement>>> = {
    individual: IndividualIcon,
    joint: JointIcon,
    corporate: CorporateIcon,
}

// Account Type Card Component
interface AccountTypeCardProps {
    accountType: AccountType
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeCard = ({ accountType, onSelect }: AccountTypeCardProps) => {
    const IconComponent = SVG_ICONS[accountType.value]

    return (
        <StyledCard variant="outlined">
            <StyledCardActionArea onClick={() => onSelect(accountType.value)}>
                <StyledCardContent>
                    <IconWrapper className="card-icon">
                        <IconComponent width={80} height={80} viewBox="0 0 167 218" />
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

const StyledCard = styled(Card)({
    flex: 1,
    minWidth: "320px",
    maxWidth: "400px",
    borderRadius: "28px",
    backgroundColor: "#ffffff",
    border: "3px solid transparent",
    boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06)",
    transition: "all 0.3s ease-in-out",
    overflow: "hidden",
    position: "relative",
    "&:hover": {
        transform: "translateY(-8px)",
        background: "linear-gradient(180deg, #fefce8 0%, #fde68a 40%, #fef3c7 100%)",
        border: "3px solid #1a1a1a",
        boxShadow: `
            0 0 0 1px rgba(253, 230, 138, 0.3),
            0 8px 32px rgba(253, 230, 138, 0.4),
            0 16px 48px rgba(251, 191, 36, 0.3),
            0 0 80px rgba(253, 230, 138, 0.2)
        `,
    },
    "&:hover .card-arrow": {
        opacity: 1,
        transform: "translateY(-50%) translateX(0)",
    },
})

const StyledCardActionArea = styled(CardActionArea)({
    height: "100%",
    padding: "32px 28px",
    "& .MuiCardActionArea-focusHighlight": {
        backgroundColor: "transparent",
    },
})

const StyledCardContent = styled(CardContent)({
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: 0,
    gap: "20px",
    "&:last-child": {
        paddingBottom: 0,
    },
})

const IconWrapper = styled(Box)({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#1a1a1a",
    transition: "color 0.3s ease-in-out",
})

const CardTitle = styled(Typography)({
    fontWeight: 600,
    fontSize: "1.125rem",
    color: "#1a1a1a",
    textAlign: "center",
    transition: "color 0.3s ease-in-out",
    marginBottom: "8px",
})

const ArrowButton = styled(Box)({
    position: "absolute",
    right: "0px",
    top: "50%",
    transform: "translateY(-50%) translateX(20px)",
    width: "52px",
    height: "48px",
    borderRadius: "24px 0% 0% 24px",
    background: "linear-gradient(90deg, #fcd34d 0%, #fde68a 30%, #fefce8 50%, #fde68a 70%, #fcd34d 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#1a1a1a",
    opacity: 0,
    transition: "all 0.3s ease-in-out",
    borderLeft: "1px solid rgba(0,0,0,0.1)",
})

const DescriptionList = styled(Box)({
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
})

const DescriptionItem = styled(Typography)({
    color: "#6b7280",
    fontSize: "0.8125rem",
    lineHeight: 1.6,
    display: "flex",
    gap: "8px",
    textAlign: "left",
    transition: "color 0.3s ease-in-out",
})

const Bullet = styled("span")({
    color: "#6b7280",
    flexShrink: 0,
    transition: "color 0.3s ease-in-out",
})

export default AccountTypeSelector
