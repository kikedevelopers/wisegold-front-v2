import type { FileSource } from "../types"

export const formatFileSize = (sizeInBytes: number): string => {
    const sizeInKB = sizeInBytes / 1024
    const sizeInMB = sizeInKB / 1024

    if (sizeInMB >= 1) {
        return `${sizeInMB.toFixed(1)}MB`
    }
    return `${sizeInKB.toFixed(1)}KB`
}

export const getSizeInKB = (sizeInBytes: number): number => {
    return Math.round(sizeInBytes / 1024)
}

export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = (error) => reject(error)
    })
}

export const createFileSource = async (file: File): Promise<FileSource> => {
    const base64 = await fileToBase64(file)
    const preview = URL.createObjectURL(file)

    return {
        source: base64,
        name: file.name,
        type: file.type,
        size: getSizeInKB(file.size),
        text_size: formatFileSize(file.size),
        preview,
    }
}

export const validateFile = (
    file: File,
    acceptedTypes: string[],
    maxSizeKB: number
): { valid: boolean; error?: string } => {
    if (!acceptedTypes.includes(file.type)) {
        return {
            valid: false,
            error: `File type not allowed. Accepted: ${acceptedTypes.join(", ")}`,
        }
    }

    const fileSizeKB = getSizeInKB(file.size)
    if (fileSizeKB > maxSizeKB) {
        const maxSizeMB = (maxSizeKB / 1024).toFixed(1)
        return {
            valid: false,
            error: `File size exceeds ${maxSizeMB}MB limit`,
        }
    }

    return { valid: true }
}

export const revokePreviewUrls = (sources: FileSource[]): void => {
    sources.forEach((source) => {
        if (source.preview) {
            URL.revokeObjectURL(source.preview)
        }
    })
}
