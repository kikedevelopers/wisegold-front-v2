import {
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Button,
    styled,
} from "@mui/material"
import { Eye } from "lucide-react"

interface ReviewIDItem {
    id: string
    accountType: string
    client: string
    typeId: string
    date: string
}

const MOCK_DATA: ReviewIDItem[] = [
    {
        id: "1",
        accountType: "Individual",
        client: "John Smith",
        typeId: "Passport",
        date: "2026-01-15",
    },
    {
        id: "2",
        accountType: "Joint",
        client: "Mary Johnson",
        typeId: "Driver License",
        date: "2026-01-14",
    },
    {
        id: "3",
        accountType: "Corporate",
        client: "ABC Corporation",
        typeId: "Business License",
        date: "2026-01-13",
    },
    {
        id: "4",
        accountType: "Individual",
        client: "Robert Williams",
        typeId: "National ID",
        date: "2026-01-12",
    },
    {
        id: "5",
        accountType: "Trust",
        client: "Williams Family Trust",
        typeId: "Trust Document",
        date: "2026-01-11",
    },
]

const TableWrapper = styled(TableContainer)(({ theme }) => ({
    "& .MuiTableRow-root": {
        "& td": {
            padding: theme.spacing(1.5),
        },
    },
    "& .row-item": {
        "&:hover": {
            backgroundColor: theme.palette.action.hover,
        },
    },
}))

const ReviewID = () => {
    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={1} mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                        Review of ID Documents
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet.
                    </Typography>
                </Stack>

                <TableWrapper>
                    <Table sx={{ minWidth: 700 }} aria-label="review id table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Account Type</TableCell>
                                <TableCell>Client</TableCell>
                                <TableCell>Type ID</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {MOCK_DATA.map((item) => (
                                <TableRow key={item.id} className="row-item">
                                    <TableCell>{item.accountType}</TableCell>
                                    <TableCell>{item.client}</TableCell>
                                    <TableCell>{item.typeId}</TableCell>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell align="right">
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            endIcon={<Eye size={16} />}
                                        >
                                            Review
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableWrapper>
            </CardContent>
        </Card>
    )
}

export default ReviewID
