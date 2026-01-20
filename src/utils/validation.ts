import { ObjectId } from "bson"
import dayjs from "dayjs";

export const isValidObjectId = (id: unknown) => {
    return ObjectId.isValid(id as string)
}

export const isValidJWTFormat = (token: string) => {
    const jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;
    return jwtRegex.test(token);
};

export const legalAge = (() => {
    const LEGAL_AGE_YEARS = 18;

    return {
        // Validación para usar en React Hook Form o lógica interna
        isValid: (date: string) => {
            if (!date) return false;
            const birthDate = dayjs(date);
            return dayjs().diff(birthDate, 'year') >= LEGAL_AGE_YEARS;
        },
        // Devuelve un objeto Dayjs listo para el Picker
        getInitialDate: () => {
            return dayjs().subtract(LEGAL_AGE_YEARS, 'year').startOf('day');
        }
    }
})();

export const isToday = (date: string) => {
    const today = dayjs().format('YYYY-MM-DD')
    return dayjs(date).format('YYYY-MM-DD') === today;
}