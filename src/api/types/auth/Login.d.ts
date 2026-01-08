import type { Response } from "../Response";

export type LoginResponse = Response<string>

export interface LoginPayload {
    email: string;
    password: string;
}
