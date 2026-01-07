import { ObjectId } from "bson"

export const isValidObjectId = (id: unknown) => {
    return ObjectId.isValid(id as string)
}
