export interface AdminCustomer {
    id: string
    fullName: string
    broker: string
    status: "Active" | "Pending"
    email: string
    mobilePhone: string
    homePhone: string
    workPhone: string
}

export type ListAdminCustomersResponse = AdminCustomer[]
