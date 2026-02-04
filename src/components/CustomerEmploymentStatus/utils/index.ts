import employmentStatusData from "../customerEmploymentStatus.json"

export interface EmploymentStatusOption {
    name: string
    value: string
}

const employmentStatusOptions: EmploymentStatusOption[] = employmentStatusData

export const getEmploymentStatusLabel = (value: string): string => {
    const option = employmentStatusOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getEmploymentStatusOption = (value: string): EmploymentStatusOption | undefined => {
    return employmentStatusOptions.find((item) => item.value === value)
}

export const getAllEmploymentStatusOptions = (): EmploymentStatusOption[] => {
    return employmentStatusOptions
}
