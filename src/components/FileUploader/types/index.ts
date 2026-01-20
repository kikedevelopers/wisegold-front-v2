export interface FileSource {
    source: string
    name: string
    type: string
    size: number
    text_size: string
    preview: string
}

export interface FileUploadResult {
    files: File[]
    sources: FileSource[]
}

export interface FileUploaderConfig {
    maxFiles?: number
    maxSizeKB?: number
    accept?: string[]
    multiple?: boolean
}

export const DEFAULT_IMAGE_ACCEPT = ["image/png", "image/jpeg", "image/jpg"]
export const DEFAULT_PDF_ACCEPT = ["application/pdf"]
export const DEFAULT_MAX_SIZE_KB = 20480 // 20MB in KB
export const DEFAULT_MAX_FILES = 1
