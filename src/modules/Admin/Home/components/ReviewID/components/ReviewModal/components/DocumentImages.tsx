import { Box, styled } from "@mui/material"

export const DocumentSection = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(3),
}))

export const DocumentSectionTitle = styled(Box)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1.5),
}))

export const DocumentImagesContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(2),
}))

export const DocumentImageCard = styled(Box)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    overflow: "hidden",
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.grey[50],
}))

export const DocumentImageLabel = styled(Box)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    padding: theme.spacing(1, 1.5),
    backgroundColor: theme.palette.background.paper,
    borderBottom: `1px solid ${theme.palette.divider}`,
    textAlign: "center",
    fontWeight: 500,
}))

export const DocumentImage = styled("img")({
    width: "100%",
    height: 160,
    objectFit: "cover",
    display: "block",
})

export const DocumentImagePlaceholder = styled(Box)(({ theme }) => ({
    width: "100%",
    height: 160,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.palette.grey[100],
    color: theme.palette.text.secondary,
    fontSize: "0.875rem",
}))
