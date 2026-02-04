import { Card, CardContent, Stack, Typography } from "@mui/material"
import { getAccountTypeByValue, type AccountTypeValue } from "@/utils/account_types"

interface UserInfoCardProps {
    fullName: string
    accountType: AccountTypeValue
    accountNumber?: string
}

const UserInfoCard = ({ fullName, accountType, accountNumber = "" }: UserInfoCardProps) => {
    const accountTypeInfo = getAccountTypeByValue(accountType)

    return (
        <>
            <Typography variant="subtitle2" fontWeight="bold">
                User Information
            </Typography>
            <Card variant="outlined" sx={{
                borderRadius: 3,
                p: 1,
                background: `linear-gradient(101deg, #F4F8FF 16.68%, #FFF4F4 43.59%, #F2EEFF 83.32%)`
            }}>
                <CardContent>
                    <Stack spacing={2} direction={"row"} justifyContent={"space-between"} >
                        <InfoItem label="Account Owner" value={fullName} />
                        <InfoItem label="Type of Account" value={accountTypeInfo?.long_name || accountType} />
                        <InfoItem label="Account Number" value={accountNumber || "—"} />
                    </Stack>
                </CardContent>
            </Card>
        </>
    )
}

interface InfoItemProps {
    label: string
    value: string
}

const InfoItem = ({ label, value }: InfoItemProps) => (
    <Stack sx={{ "& p": { lineHeight: 1.1 } }} >
        <Typography variant="caption" color="text.secondary" fontSize={".7rem"}>
            {label}
        </Typography>
        <Typography variant="body2" fontWeight="medium" fontSize={".87rem"} >
            {value}
        </Typography>
    </Stack>
)

export default UserInfoCard
