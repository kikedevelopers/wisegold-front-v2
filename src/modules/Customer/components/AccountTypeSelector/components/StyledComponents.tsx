import { Box, Card, CardActionArea, CardContent, Container, Stack, Typography, styled } from "@mui/material"

export const StyledContainer = styled(Container)(({ theme }) => ({
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(6),
    minHeight: "100vh",
}))

export const HeaderSection = styled(Stack)({
    alignItems: "center",
    marginBottom: "48px",
    marginTop: "16px",
    gap: "8px",
})

export const Title = styled(Typography)({
    fontWeight: 600,
    fontSize: "1.5rem",
    color: "#1a1a1a",
    textAlign: "center",
})

export const Subtitle = styled(Typography)({
    color: "#6b7280",
    fontSize: "0.875rem",
    textAlign: "center",
})

export const CardsContainer = styled(Stack)(({ theme }) => ({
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

export const StyledCard = styled(Card)({
    flex: 1,
    minWidth: "320px",
    maxWidth: "400px",
    borderRadius: "28px",
    backgroundColor: "#ffffff",
    border: "3px solid transparent",
    boxShadow: "0 4px 24px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease-in-out",
    overflow: "hidden",
    position: "relative",
    "&:hover": {
        transform: "translateY(-8px)",
        background: "linear-gradient(180deg, #fefce8 0%, #fde68a 40%, #fef3c7 100%)",
        border: "3px solid #1a1a1a",
    },
    "&:hover .card-arrow": {
        opacity: 1,
        transform: "translateY(-50%) translateX(0)",
    },
})

export const StyledCardActionArea = styled(CardActionArea)({
    height: "100%",
    padding: "32px 28px",
    "& .MuiCardActionArea-focusHighlight": {
        backgroundColor: "transparent",
    },
})

export const StyledCardContent = styled(CardContent)({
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

export const IconWrapper = styled(Box)({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#1a1a1a",
    transition: "color 0.3s ease-in-out",
})

export const CardTitle = styled(Typography)({
    fontWeight: 600,
    fontSize: "1.125rem",
    color: "#1a1a1a",
    textAlign: "center",
    transition: "color 0.3s ease-in-out",
    marginBottom: "8px",
})

export const ArrowButton = styled(Box)({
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

export const DescriptionList = styled(Box)({
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
})

export const DescriptionItem = styled(Typography)({
    color: "#6b7280",
    fontSize: "0.8125rem",
    lineHeight: 1.6,
    display: "flex",
    gap: "8px",
    textAlign: "left",
    transition: "color 0.3s ease-in-out",
})

export const Bullet = styled("span")({
    color: "#6b7280",
    flexShrink: 0,
    transition: "color 0.3s ease-in-out",
})
