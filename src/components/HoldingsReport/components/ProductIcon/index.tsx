import { type FC } from "react"
import { Box } from "@mui/material"
import { CircleDollarSign } from "lucide-react"

interface ProductIconProps {
    productKey: string
}

const ProductIcon: FC<ProductIconProps> = ({ productKey }) => {
    const getIconContent = () => {
        switch (productKey.toUpperCase()) {
            case "XAU":
            case "AU":
                return (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#666" strokeWidth="1.5" fill="none"/>
                        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#666">AU</text>
                    </svg>
                )
            case "XAG":
            case "AG":
                return (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#666" strokeWidth="1.5" fill="none"/>
                        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#666">AG</text>
                    </svg>
                )
            case "XPT":
            case "PT":
                return (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#666" strokeWidth="1.5" fill="none"/>
                        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#666">PT</text>
                    </svg>
                )
            case "XPD":
            case "PD":
                return (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#666" strokeWidth="1.5" fill="none"/>
                        <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="#666">PD</text>
                    </svg>
                )
            case "USD":
            case "CASH":
                return <CircleDollarSign size={20} color="#666" />
            default:
                return (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#666" strokeWidth="1.5" fill="none"/>
                        <text x="12" y="16" textAnchor="middle" fontSize="8" fontWeight="600" fill="#666">{productKey.slice(0, 3)}</text>
                    </svg>
                )
        }
    }

    return (
        <Box
            sx={{
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: "1px solid #E5E7EB",
                backgroundColor: "#FAFAFA",
            }}
        >
            {getIconContent()}
        </Box>
    )
}

export default ProductIcon
