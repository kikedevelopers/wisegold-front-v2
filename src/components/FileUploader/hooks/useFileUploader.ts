import { useState, useCallback, useRef } from "react"
import type { FileSource, FileUploadResult } from "../types"
import { DEFAULT_IMAGE_ACCEPT, DEFAULT_MAX_SIZE_KB, DEFAULT_MAX_FILES } from "../types"
import { createFileSource, validateFile, revokePreviewUrls } from "../utils"

interface UseFileUploaderProps {
    maxFiles?: number
    maxSizeKB?: number
    accept?: string[]
    onChange?: (result: FileUploadResult) => void
    onError?: (error: string) => void
}

interface UseFileUploaderReturn {
    files: File[]
    sources: FileSource[]
    inputRef: React.RefObject<HTMLInputElement | null>
    handleClick: () => void
    handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void
    removeFile: (index: number) => void
    clearFiles: () => void
    isLoading: boolean
    error: string | null
}

export const useFileUploader = ({
    maxFiles = DEFAULT_MAX_FILES,
    maxSizeKB = DEFAULT_MAX_SIZE_KB,
    accept = DEFAULT_IMAGE_ACCEPT,
    onChange,
    onError,
}: UseFileUploaderProps = {}): UseFileUploaderReturn => {
    const [files, setFiles] = useState<File[]>([])
    const [sources, setSources] = useState<FileSource[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleClick = useCallback(() => {
        inputRef.current?.click()
    }, [])

    const emitChange = useCallback(
        (newFiles: File[], newSources: FileSource[]) => {
            onChange?.({
                files: newFiles,
                sources: newSources,
            })
        },
        [onChange]
    )

    const handleFileChange = useCallback(
        async (event: React.ChangeEvent<HTMLInputElement>) => {
            const selectedFiles = event.target.files
            if (!selectedFiles || selectedFiles.length === 0) return

            setIsLoading(true)
            setError(null)

            const filesToProcess = Array.from(selectedFiles).slice(0, maxFiles - files.length)

            if (filesToProcess.length === 0) {
                setError(`Maximum ${maxFiles} file(s) allowed`)
                onError?.(`Maximum ${maxFiles} file(s) allowed`)
                setIsLoading(false)
                return
            }

            const validFiles: File[] = []
            const newSources: FileSource[] = []

            for (const file of filesToProcess) {
                const validation = validateFile(file, accept, maxSizeKB)
                if (!validation.valid) {
                    setError(validation.error || "Invalid file")
                    onError?.(validation.error || "Invalid file")
                    continue
                }

                try {
                    const fileSource = await createFileSource(file)
                    validFiles.push(file)
                    newSources.push(fileSource)
                } catch {
                    setError("Error processing file")
                    onError?.("Error processing file")
                }
            }

            if (validFiles.length > 0) {
                const updatedFiles = [...files, ...validFiles]
                const updatedSources = [...sources, ...newSources]
                setFiles(updatedFiles)
                setSources(updatedSources)
                emitChange(updatedFiles, updatedSources)
            }

            setIsLoading(false)
            if (inputRef.current) {
                inputRef.current.value = ""
            }
        },
        [files, sources, maxFiles, accept, maxSizeKB, emitChange, onError]
    )

    const removeFile = useCallback(
        (index: number) => {
            const sourceToRemove = sources[index]
            if (sourceToRemove?.preview) {
                URL.revokeObjectURL(sourceToRemove.preview)
            }

            const updatedFiles = files.filter((_, i) => i !== index)
            const updatedSources = sources.filter((_, i) => i !== index)

            setFiles(updatedFiles)
            setSources(updatedSources)
            setError(null)
            emitChange(updatedFiles, updatedSources)
        },
        [files, sources, emitChange]
    )

    const clearFiles = useCallback(() => {
        revokePreviewUrls(sources)
        setFiles([])
        setSources([])
        setError(null)
        emitChange([], [])
    }, [sources, emitChange])

    return {
        files,
        sources,
        inputRef,
        handleClick,
        handleFileChange,
        removeFile,
        clearFiles,
        isLoading,
        error,
    }
}
