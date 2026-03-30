import { Box, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material"

interface Account {
    account_id: string
    account_number: string
    account_type: string
}

interface Assignment {
    id: string
    user_type: string
    username: string
}

interface AccountHeaderProps {
    clientName: string
    clientEmail: string
    assignment: Assignment[]
    accounts: Account[]
    selectedAccountId: string | null
    onAccountChange: (accountId: string) => void
}

export const AccountHeader = ({
    clientName,
    clientEmail,
    assignment,
    accounts,
    selectedAccountId,
    onAccountChange,
}: AccountHeaderProps) => {
    const broker = assignment.find((a) => a.user_type === "broker_account")

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                py: 3,
                px: 2,
                borderBottom: "1px solid",
                borderColor: "divider",
            }}
        >
            <Box>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.5px" }}>
                    Client
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 500, mt: 0.5 }}>
                    {clientName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {clientEmail}
                </Typography>
            </Box>

            <Box>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.5px" }}>
                    Professional Intermediary
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 500, mt: 0.5 }}>
                    {broker?.username || "N/A"}
                </Typography>
                {/* <Typography variant="body2" color="text.secondary">
                    Heavy Metals LLC
                </Typography> */}
            </Box>

            <Box>
                <FormControl size="small" sx={{ minWidth: 150 }}>
                    <InputLabel id="account-select-label" sx={{ textTransform: "uppercase", fontSize: "0.75rem" }}>
                        Select Account
                    </InputLabel>
                    <Select
                        labelId="account-select-label"
                        value={selectedAccountId || ""}
                        onChange={(e) => onAccountChange(e.target.value)}
                        label="Select Account"
                    >
                        {accounts.map((account) => (
                            <MenuItem key={account.account_id} value={account.account_id}>
                                {account.account_number}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>
        </Box>
    )
}
