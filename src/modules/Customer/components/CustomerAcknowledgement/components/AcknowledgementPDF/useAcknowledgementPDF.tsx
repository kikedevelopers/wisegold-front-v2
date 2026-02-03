import { useCallback, useState } from "react"
import { pdf } from "@react-pdf/renderer"
import AcknowledgementPDF from "./index"
import type { AcknowledgementPDFData, SignedDocumentOutput } from "./types"

interface UseAcknowledgementPDFReturn {
    generateBase64: () => Promise<SignedDocumentOutput | null>
    downloadPDF: () => Promise<void>
    isGenerating: boolean
}

export const useAcknowledgementPDF = (data: AcknowledgementPDFData | null): UseAcknowledgementPDFReturn => {
    const [isGenerating, setIsGenerating] = useState(false)

    const generateBlob = useCallback(async (): Promise<Blob | null> => {
        if (!data) return null

        try {
            const pdfDocument = <AcknowledgementPDF data={data} />
            const blob = await pdf(pdfDocument).toBlob()
            return blob
        } catch (error) {
            console.error("Error generating PDF blob:", error)
            return null
        }
    }, [data])

    const generateBase64 = useCallback(async (): Promise<SignedDocumentOutput | null> => {
        if (!data) return null

        setIsGenerating(true)
        try {
            const blob = await generateBlob()
            if (!blob) return null

            const base64 = await blobToBase64(blob)
            const sizeInMB = blob.size / (1024 * 1024)

            return {
                source: base64,
                mime_type: "application/pdf",
                size: parseFloat(sizeInMB.toFixed(4)),
                name: "acknowledgement",
                ext: ".pdf",
            }
        } catch (error) {
            console.error("Error generating PDF base64:", error)
            return null
        } finally {
            setIsGenerating(false)
        }
    }, [data, generateBlob])

    const downloadPDF = useCallback(async (): Promise<void> => {
        if (!data) return

        setIsGenerating(true)
        try {
            const blob = await generateBlob()
            if (!blob) return

            const url = URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = `acknowledgement_${data.clientInfo.full_name.replace(/\s+/g, "_")}.pdf`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)
        } catch (error) {
            console.error("Error downloading PDF:", error)
        } finally {
            setIsGenerating(false)
        }
    }, [data, generateBlob])

    return {
        generateBase64,
        downloadPDF,
        isGenerating,
    }
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => {
            const result = reader.result as string
            const base64 = result.split(",")[1]
            resolve(base64)
        }
        reader.onerror = reject
        reader.readAsDataURL(blob)
    })
}
