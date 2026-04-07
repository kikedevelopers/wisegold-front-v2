export const roundToDecimals = (value: unknown, decimals: number = 4): number => {
    if (value === null || value === undefined) return -1

    const num = Number(value)

    if (!Number.isFinite(num)) return -1

    const factor = Math.pow(10, decimals)
    return Math.round(num * factor) / factor
}

export const formatCurrency = (value: unknown, currency: string = "USD"): string => {
    const num = roundToDecimals(value, 2)

    if (num === -1) return "$0.00"

    const hasDecimals = num % 1 !== 0
    const locale = "en-US"

    if (!hasDecimals) {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(num)
    }

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(num)
}

export const formatPercent = (value: unknown, decimals: number = 2): string => {
    const num = roundToDecimals(value, decimals)

    if (num === -1) return "0%"

    return `${num.toFixed(decimals)}%`
}

/**
 * Formats a numeric value representing a signed financial amount.
 * Negative values are displayed in parentheses instead of with a minus sign.
 * To change the negative representation, update only this function.
 *
 * Example: -610.52 → "($ 610.52)"
 */
export const formatNegativeInParentheses = (
    value: unknown,
    currency: string = "USD"
): string => {
    const num = roundToDecimals(value, 4)
    if (num === -1) return "$0.00"
    if (num < 0) {
        return `(${formatCurrency(Math.abs(num), currency)})`
    }
    return formatCurrency(num, currency)
}

export const formatQuantity = (value: unknown, productKey: string): string => {
    if (productKey === "USD") {
        return formatCurrency(value)
    }

    const num = roundToDecimals(value, 4)

    if (num === -1) return "0"

    const hasDecimals = num % 1 !== 0

    if (!hasDecimals) {
        return new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(num)
    }

    return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(num)
}
