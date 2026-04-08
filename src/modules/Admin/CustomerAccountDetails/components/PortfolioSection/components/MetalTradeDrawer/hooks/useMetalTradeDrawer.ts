import { useEffect, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useMetalTradeStore, type TradeAction, type MetalSymbol } from "../../../store/metalTradeStore"
import { tradeAsset } from "@/api/services/admin"
import { notifySuccess, notifyError } from "@/utils/notify"

const METAL_NAMES: Record<MetalSymbol, string> = {
    AU: "Gold",
    AG: "Silver",
    PT: "Platinum",
    PD: "Palladium",
}

const ACTION_VERBS: Record<TradeAction, string> = {
    buy: "Buy",
    sell: "Sell",
}

const tradeFormSchema = z.object({
    quantity_oz: z
        .number({ invalid_type_error: "Enter a valid amount" })
        .positive("Quantity must be greater than 0"),
    price_oz: z
        .number({ invalid_type_error: "Enter a valid price" })
        .positive("Price must be greater than 0"),
    broker_fee_pct: z
        .number({ invalid_type_error: "Enter a valid fee" })
        .min(0, "Fee cannot be negative")
        .max(999, "Fee cannot exceed 999%"),
})

type TradeFormValues = z.infer<typeof tradeFormSchema>

export const useMetalTradeDrawer = () => {
    const { isOpen, action, metal, accountId, metalPrice, closeDrawer, resetState } =
        useMetalTradeStore()

    const queryClient = useQueryClient()

    const {
        setValue,
        watch,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TradeFormValues>({
        resolver: zodResolver(tradeFormSchema),
        defaultValues: {
            quantity_oz: undefined,
            price_oz: undefined,
            broker_fee_pct: undefined,
        },
    })

    useEffect(() => {
        if (!isOpen) {
            reset({ quantity_oz: undefined, price_oz: undefined, broker_fee_pct: undefined })
        }
    }, [isOpen, reset])

    const watchedQuantity = watch("quantity_oz")
    const watchedPrice = watch("price_oz")
    const watchedFee = watch("broker_fee_pct")

    const subTotal = useMemo(() => {
        const qty = watchedQuantity ?? 0
        const price = watchedPrice ?? 0
        return qty * price
    }, [watchedQuantity, watchedPrice])

    const brokerFee = useMemo(() => {
        const feePct = watchedFee ?? 0
        return (feePct / 100) * subTotal
    }, [watchedFee, subTotal])

    const total = useMemo(() => subTotal + brokerFee, [subTotal, brokerFee])

    const { mutate, isPending } = useMutation({
        mutationFn: (values: TradeFormValues) => {
            return tradeAsset({
                account_id: accountId!,
                asset: metal!,
                quantity_oz: values.quantity_oz,
                price_oz: values.price_oz,
                price_oz_process: values.price_oz,
                broker_fee_pct: values.broker_fee_pct,
                sub_total: subTotal,
                broker_fee: brokerFee,
                total,
                type_transaction: action!,
            })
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

    const drawerTitle = useMemo(() => {
        if (!action || !metal) return ""
        return `${ACTION_VERBS[action]} ${METAL_NAMES[metal]}`
    }, [action, metal])

    const buttonText = useMemo(() => {
        if (!action || !metal) return ""
        return `Confirm ${ACTION_VERBS[action]} ${METAL_NAMES[metal]}`
    }, [action, metal])

    const handleClose = () => {
        closeDrawer()
    }

    const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "")
        const numeric = parseFloat(raw)
        setValue("quantity_oz", isNaN(numeric) ? (undefined as unknown as number) : numeric, {
            shouldValidate: true,
        })
    }

    const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "")
        const numeric = parseFloat(raw)
        setValue("price_oz", isNaN(numeric) ? (undefined as unknown as number) : numeric, {
            shouldValidate: true,
        })
    }

    const handleFeeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "")
        const numeric = parseFloat(raw)
        if (!isNaN(numeric) && numeric > 999) return
        setValue("broker_fee_pct", isNaN(numeric) ? (undefined as unknown as number) : numeric, {
            shouldValidate: true,
        })
    }

    const onSubmit = handleSubmit((values) => {
        mutate(values)
    })

    const displayQuantity =
        watchedQuantity && watchedQuantity > 0 ? String(watchedQuantity) : ""
    const displayPrice =
        watchedPrice && watchedPrice > 0 ? String(watchedPrice) : ""
    const displayFee =
        watchedFee !== undefined && watchedFee >= 0 ? String(watchedFee) : ""

    return {
        isOpen,
        action,
        metal,
        metalPrice,
        isPending,
        drawerTitle,
        buttonText,
        displayQuantity,
        displayPrice,
        displayFee,
        subTotal,
        brokerFee,
        total,
        errors,
        handleClose,
        handleQuantityChange,
        handlePriceChange,
        handleFeeChange,
        onSubmit,
    }
}
