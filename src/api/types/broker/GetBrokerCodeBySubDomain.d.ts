import type { Response } from "../Response";

export type GetBrokerCodeBySubDomainApiResponse = Response<{
    id: string;
    code: number;
}>;

export interface GetBrokerCodeBySubDomainFnResponse {
    _id: string;
    broker_code: number;
}