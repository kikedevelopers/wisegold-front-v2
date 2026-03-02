import { useCallback } from "react"
import dayjs from "dayjs"

interface DownloadOptions {
    mimeType?: string
    fileName?: string
}

export const useDownloadBase64File = () => {
    const downloadFile = useCallback((base64: string, options?: DownloadOptions) => {
        const { mimeType, fileName } = options || {}

        let finalBase64 = base64
        let fileExtension = "bin"

        if (mimeType) {
            const base64Header = `data:${mimeType};base64,`
            if (!base64.startsWith("data:")) {
                finalBase64 = base64Header + base64
            } else {
                finalBase64 = base64.replace(/^data:[^;]+;base64,/, base64Header)
            }

            const mimeExtensionMap: Record<string, string> = {
                "application/pdf": "pdf",
                "image/png": "png",
                "image/jpeg": "jpg",
                "image/jpg": "jpg",
                "text/plain": "txt",
                "application/json": "json",
            }
            fileExtension = mimeExtensionMap[mimeType] || "bin"
        } else {
            if (!base64.startsWith("data:")) {
                finalBase64 = `data:application/octet-stream;base64,${base64}`
            }

            const mimeMatch = finalBase64.match(/^data:([^;]+);/)
            if (mimeMatch) {
                const detectedMime = mimeMatch[1]
                const mimeExtensionMap: Record<string, string> = {
                    "application/pdf": "pdf",
                    "image/png": "png",
                    "image/jpeg": "jpg",
                    "image/jpg": "jpg",
                    "text/plain": "txt",
                    "application/json": "json",
                }
                fileExtension = mimeExtensionMap[detectedMime] || "bin"
            }
        }

        const finalFileName =
            fileName || `${dayjs().unix()}-${dayjs().format("MMDDYYYY")}.${fileExtension}`

        const link = document.createElement("a")
        link.href = finalBase64
        link.download = finalFileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }, [])

    return { downloadFile }
}
