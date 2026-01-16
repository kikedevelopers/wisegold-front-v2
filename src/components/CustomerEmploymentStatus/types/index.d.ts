type EmploymentStatusValue = "employed" | "self-employed" | "retired" | "home-maker" | "student" | "unemployed"

export interface EmploymentStatusProps {
    value: EmploymentStatusValue
    name: string
}