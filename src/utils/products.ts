export type ProductKey = "AU" | "AG" | "PT" | "PD" | "USD"

export interface Product {
    key: ProductKey
    label: string
    name: string
    symbol: string
    color: string
}

const PRODUCTS: Record<ProductKey, Product> = {
    AU: {
        key: "AU",
        label: "Gold (AU)",
        name: "Gold",
        symbol: "AU",
        color: "#FFD700",
    },
    AG: {
        key: "AG",
        label: "Silver (AG)",
        name: "Silver",
        symbol: "AG",
        color: "#C0C0C0",
    },
    PT: {
        key: "PT",
        label: "Platinum (PT)",
        name: "Platinum",
        symbol: "PT",
        color: "#E5E4E2",
    },
    PD: {
        key: "PD",
        label: "Palladium (PD)",
        name: "Palladium",
        symbol: "PD",
        color: "#CED0DD",
    },
    USD: {
        key: "USD",
        label: "Cash (USD)",
        name: "Cash",
        symbol: "USD",
        color: "#85BB65",
    },
}

const PRODUCT_ALIASES: Record<string, ProductKey> = {
    au: "AU",
    AU: "AU",
    gold: "AU",
    Gold: "AU",
    GOLD: "AU",
    ag: "AG",
    AG: "AG",
    silver: "AG",
    Silver: "AG",
    SILVER: "AG",
    pt: "PT",
    PT: "PT",
    platinum: "PT",
    Platinum: "PT",
    PLATINUM: "PT",
    pd: "PD",
    PD: "PD",
    palladium: "PD",
    Palladium: "PD",
    PALLADIUM: "PD",
    usd: "USD",
    USD: "USD",
    cash: "USD",
    Cash: "USD",
    CASH: "USD",
}

export const getProductByKey = (key: string): Product | null => {
    const normalizedKey = PRODUCT_ALIASES[key]
    if (!normalizedKey) return null
    return PRODUCTS[normalizedKey] ?? null
}

export const getProductLabel = (key: string): string => {
    const product = getProductByKey(key)
    return product?.label ?? key
}

export const getProductColor = (key: string): string => {
    const product = getProductByKey(key)
    return product?.color ?? "#000000"
}

export const getProductName = (key: string): string => {
    const product = getProductByKey(key)
    return product?.name ?? key
}

export const getAllProducts = (): Product[] => {
    return Object.values(PRODUCTS)
}

export const getMetalProducts = (): Product[] => {
    return Object.values(PRODUCTS).filter((p) => p.key !== "USD")
}

export const isValidProductKey = (key: string): key is ProductKey => {
    return key in PRODUCT_ALIASES
}
