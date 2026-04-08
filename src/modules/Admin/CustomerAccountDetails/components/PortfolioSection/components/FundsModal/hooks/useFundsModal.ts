import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useFundsModalStore } from "../../../store/fundsModalStore"
import { addFundsToAccount, withdrawFundsFromAccount } from "@/api/services/admin"
import { notifySuccess, notifyError } from "@/utils/notify"
import { formatCurrency as formatCurrencyUtil } from "@util/numbers"

const fundsFormSchema = z.object({
    amount: z
        .number({ invalid_type_error: "Please enter a valid amount" })
        .positive("Amount must be greater than 0"),
})

type FundsFormValues = z.infer<typeof fundsFormSchema>

export const useFundsModal = () => {
    const { isOpen, modalType, accountId, currency, closeModal, resetState } =
        useFundsModalStore()

    const queryClient = useQueryClient()

    const {
        setValue,
        watch,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FundsFormValues>({
        resolver: zodResolver(fundsFormSchema),
        defaultValues: { amount: undefined },
    })

    const watchedAmount = watch("amount")

    useEffect(() => {
        if (!isOpen) {
            reset({ amount: undefined })
        }
    }, [isOpen, reset])

    const { mutate, isPending } = useMutation({
        mutationFn: (values: FundsFormValues) => {
            const payload = { amount: values.amount, account_id: accountId! }
            if (modalType === "deposit") return addFundsToAccount(payload)
            return withdrawFundsFromAccount(payload)
        },
        onSuccess: (response) => {
            notifySuccess(response.message)
            queryClient.invalidateQueries({ queryKey: ["transaction-details", accountId] })
            queryClient.invalidateQueries({ queryKey: ["simpleBalance", accountId] })
            resetState()
        },
        onError: (error: Error) => {
            notifyError(error.message || "An error occurred. Please try again.")
        },
    })

    const getModalTitle = (): string => {
        if (modalType === "deposit") return "Add Funds"
        if (modalType === "withdrawal") return "Withdrawal Funds"
        return ""
    }

    const getActionText = (): string => {
        if (modalType === "deposit") return "Add Funds"
        if (modalType === "withdrawal") return "Withdrawal Funds"
        return ""
    }

    const getDescriptionText = (): string => {
        const numericAmount = watchedAmount ?? 0
        const formattedAmount = formatCurrencyUtil(numericAmount, currency)
        if (modalType === "deposit") {
            return `The customer will receive ${formattedAmount} ${currency} in this account`
        }
        if (modalType === "withdrawal") {
            return `The customer will withdraw ${formattedAmount} ${currency} from this account`
        }
        return ""
    }

    const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "")
        const numeric = parseFloat(raw)
        setValue("amount", isNaN(numeric) ? (undefined as unknown as number) : numeric, {
            shouldValidate: true,
        })
    }

    const handleClose = () => {
        closeModal()
    }

    const onSubmit = handleSubmit((values) => {
        mutate(values)
    })

    const formattedDisplayAmount =
        watchedAmount && watchedAmount > 0
            ? formatCurrencyUtil(watchedAmount, currency)
            : ""

    const amountError = errors.amount?.message

    return {
        isOpen,
        modalType,
        currency,
        isPending,
        formattedDisplayAmount,
        amountError,
        getModalTitle,
        getActionText,
        getDescriptionText,
        handleAmountChange,
        handleClose,
        onSubmit,
    }
}
