import type { Response } from "../Response";

export type RegisterAsCustomerResponse = Response<{
    acron: string;
    user_id: string;
    verification_code: string;
}>

export interface RegisterAsCustomerPayload {
    email: string;
    password: string;
    code_broker: string;
}