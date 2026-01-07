export interface Response<T> {
    data: T,
    errors: unknown,
    message: string,
    status_code: number
}