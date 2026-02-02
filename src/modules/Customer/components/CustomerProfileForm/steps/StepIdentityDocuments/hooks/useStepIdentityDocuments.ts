import type z from "zod"
import { createIdentityDocumentSchema, transformIdentityDocumentData, type AttachmentSource, type AttachmentType, type IdentityDocumentSchemaType } from "../../../schemas/customerProfile.schema"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import dayjs from "dayjs"
import { useCallback, useEffect, useMemo } from "react"
import type { FileUploadResult } from "@component/FileUploader/types"
import { useRegisterIdentityDocument } from "../../../hooks/useRegisterIdentityDocument"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"

type StepIdentityDocumentsSchemaType = z.input<ReturnType<typeof createIdentityDocumentSchema>>

export const useStepIdentityDocuments = () => {
    const stepIdentityDocumentsSchema = createIdentityDocumentSchema()
    const setIsLoading = useCustomerProfileFormStore((state) => state.setIsLoading)
    const registerMutation = useRegisterIdentityDocument()

    useEffect(() => {
        setIsLoading(registerMutation.isPending)
    }, [registerMutation.isPending, setIsLoading])

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<StepIdentityDocumentsSchemaType>({
        resolver: zodResolver(stepIdentityDocumentsSchema),
        defaultValues: {
            primary_doc_number: "",
            doc_type: null,
            doc_number: "",
            expired_at: dayjs().add(1, "year"),
            attachments: [],
        },
        mode: "onSubmit"
    })

    const watchedAttachments = useWatch({ control, name: "attachments" })
    const attachments = useMemo(() => watchedAttachments || [], [watchedAttachments])

    const hasImages = useMemo(() => {
        return attachments.some((a: AttachmentSource) => a.attach === "front_side") ||
            attachments.some((a: AttachmentSource) => a.attach === "back_side")
    }, [attachments])

    const hasPdf = useMemo(() => {
        return attachments.some((a: AttachmentSource) => a.attach === "pdf")
    }, [attachments])

    const hasFrontSide = useMemo(() => {
        return attachments.some((a: AttachmentSource) => a.attach === "front_side")
    }, [attachments])

    const hasBackSide = useMemo(() => {
        return attachments.some((a: AttachmentSource) => a.attach === "back_side")
    }, [attachments])

    const handleFileChange = useCallback((result: FileUploadResult, attachType: AttachmentType) => {
        if (result.sources.length > 0) {
            const source = result.sources[0]
            const newAttachment: AttachmentSource = {
                ...source,
                attach: attachType,
            }

            const filteredAttachments = attachments.filter((a: AttachmentSource) => a.attach !== attachType)
            setValue("attachments", [...filteredAttachments, newAttachment], { shouldValidate: true })
        }
    }, [attachments, setValue])

    const handleFileRemove = useCallback((attachType: AttachmentType) => {
        const filteredAttachments = attachments.filter((a: AttachmentSource) => a.attach !== attachType)
        setValue("attachments", filteredAttachments, { shouldValidate: true })
    }, [attachments, setValue])

    const handleStepSubmit = handleSubmit((data) => {
        const transformedData = transformIdentityDocumentData(data as IdentityDocumentSchemaType)
        registerMutation.mutate(transformedData)
    })

    const attachmentError = errors.attachments?.message || errors.attachments?.root?.message

    return {
        control,
        errors,
        handleStepSubmit,
        handleFileChange,
        handleFileRemove,
        hasImages,
        hasPdf,
        hasFrontSide,
        hasBackSide,
        attachmentError,
    }
}
