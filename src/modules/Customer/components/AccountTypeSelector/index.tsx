import { useState } from "react"
import { Box, Card, CardActionArea, CardContent, Container, Stack, Typography } from "@mui/material"
import { getAllAccountTypes, type AccountType, type AccountTypeValue } from "@/utils/account_types"
import JointMembersModal from "./components/JointMembersModal"

interface AccountTypeSelectorProps {
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeSelector = ({ onSelect }: AccountTypeSelectorProps) => {
    const accountTypes = getAllAccountTypes()
    const [showJointModal, setShowJointModal] = useState(false)

    const handleAccountTypeClick = (accountType: AccountTypeValue) => {
        if (accountType === "joint") {
            setShowJointModal(true)
        } else {
            onSelect(accountType)
        }
    }

    const handleJointModalConfirm = () => {
        setShowJointModal(false)
        onSelect("joint")
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Stack alignItems="center" mb={5} mt={2} >
                <Typography variant="h5" fontWeight="bold" textAlign="center">
                    Account Types
                </Typography>
                <Typography variant="body1" color="text.secondary" textAlign="center">
                    Select the type of account you want to apply to
                </Typography>
            </Stack>

            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={3}
                justifyContent="center"
                alignItems="stretch"
            >
                {accountTypes.map((accountType) => (
                    <AccountTypeCard
                        key={accountType.value}
                        accountType={accountType}
                        onSelect={handleAccountTypeClick}
                    />
                ))}
            </Stack>

            <JointMembersModal
                open={showJointModal}
                onConfirm={handleJointModalConfirm}
                onClose={() => setShowJointModal(false)}
            />
        </Container>
    )
}

interface AccountTypeCardProps {
    accountType: AccountType
    onSelect: (accountType: AccountTypeValue) => void
}

const AccountTypeCard = ({ accountType, onSelect }: AccountTypeCardProps) => {
    const IconComponent = accountType.icon

    return (
        <Card
            sx={{
                flex: 1,
                borderRadius: 8,
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6,
                },
            }}
            variant="outlined"
        >
            <CardActionArea
                onClick={() => onSelect(accountType.value)}
                sx={{ height: "100%", p: 2 }}
            >
                <CardContent sx={{ height: "100%" }}>
                    <Stack spacing={3} alignItems="center" height="100%">
                        <Stack>
                            <Box
                                sx={{
                                    p: 1,
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <IconComponent size={60} />
                            </Box>

                            <Typography variant="h6" fontWeight="bold" textAlign="center">
                                {accountType.long_name}
                            </Typography>
                        </Stack>

                        <Stack spacing={1} flex={1}>
                            {accountType.lines_description.map((line, index) => (
                                <Typography
                                    key={index}
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ lineHeight: 1.5 }}
                                >
                                    {line}
                                </Typography>
                            ))}
                        </Stack>
                    </Stack>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}

export default AccountTypeSelector
