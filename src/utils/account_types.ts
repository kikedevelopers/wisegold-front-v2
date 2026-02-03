import { Building2Icon, UserIcon, UsersIcon, type LucideIcon } from "lucide-react"

export type AccountTypeValue = "individual" | "joint" | "corporate"

export interface AccountType {
    long_name: string
    short_name: string
    description: string
    lines_description: string[]
    value: AccountTypeValue
    icon: LucideIcon
}

const ACCOUNT_TYPES_MAP: Record<AccountTypeValue, AccountType> = {
    individual: {
        long_name: "Individual Account",
        short_name: "Individual",
        description: "A personal account for individual investors",
        lines_description: [
            "A Precious Metals Bullion account with only one owner.",
            "Should the account owner die, all assets are passed on to his or her state.",
        ],
        value: "individual",
        icon: UserIcon
    },
    joint: {
        long_name: "Joint Account",
        short_name: "Joint",
        description: "A joint account for multiple investors",
        lines_description: [
            "A Precious Metals Bullion account with two or more adult owners.",
            "Each account owner has an undivided interest in the assets.",
            "Should one account owner die, the surviving account owner(s) retain(s) the rights to the entire account."
        ],
        value: "joint",
        icon: UsersIcon
    },
    corporate: {
        long_name: "Corporate Account",
        short_name: "Corporate",
        description: "A corporate account for businesses",
        lines_description: [
            "A Precious Metals Bullion account established by a legal entity, authorized by a Country, State or Province, ordinarily consisting of an association of numerous individuals.",
            "A corporation can acquire assets, enter into contracts, sue or be sued, and pay taxes in its own name.",
            "Should the account owner die, all assets are passed on to his or her state."
        ],
        value: "corporate",
        icon: Building2Icon
    }
}

const ACCOUNT_TYPE_ALIASES: Record<string, AccountTypeValue> = {
    individual: "individual",
    Individual: "individual",
    INDIVIDUAL: "individual",
    joint: "joint",
    Joint: "joint",
    JOINT: "joint",
    join: "joint",
    corporate: "corporate",
    Corporate: "corporate",
    CORPORATE: "corporate",
}

export const getAccountTypeByValue = (value: string): AccountType | null => {
    const normalizedValue = ACCOUNT_TYPE_ALIASES[value]
    if (!normalizedValue) return null
    return ACCOUNT_TYPES_MAP[normalizedValue] ?? null
}

export const getAccountTypeLongName = (value: string): string => {
    const accountType = getAccountTypeByValue(value)
    return accountType?.long_name ?? value
}

export const getAccountTypeShortName = (value: string): string => {
    const accountType = getAccountTypeByValue(value)
    return accountType?.short_name ?? value
}

export const getAccountTypeIcon = (value: string): LucideIcon | null => {
    const accountType = getAccountTypeByValue(value)
    return accountType?.icon ?? null
}

export const getAccountTypeLinesDescription = (value: string): string[] => {
    const accountType = getAccountTypeByValue(value)
    return accountType?.lines_description ?? []
}

export const getAllAccountTypes = (): AccountType[] => {
    return Object.values(ACCOUNT_TYPES_MAP)
}

export const isValidAccountTypeValue = (value: string): value is AccountTypeValue => {
    return value in ACCOUNT_TYPE_ALIASES
}

export const ACCOUNT_TYPES = Object.values(ACCOUNT_TYPES_MAP)