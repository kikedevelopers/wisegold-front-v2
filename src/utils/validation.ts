import { ObjectId } from "bson"

export const isValidObjectId = (id: unknown) => {
    return ObjectId.isValid(id as string)
}

export const isValidJWTFormat = (token: string) => {
    const jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;
    return jwtRegex.test(token);
};