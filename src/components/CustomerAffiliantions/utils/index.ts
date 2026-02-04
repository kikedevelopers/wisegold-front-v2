import affiliationsData from "../affiliations.json"

export interface AffiliationQuestion {
    name: string
    value: string
}

const affiliationQuestions: AffiliationQuestion[] = affiliationsData

export const getAffiliationQuestion = (index: number): AffiliationQuestion | undefined => {
    return affiliationQuestions[index]
}

export const getAffiliationQuestionByValue = (value: string): AffiliationQuestion | undefined => {
    return affiliationQuestions.find((item) => item.value === value)
}

export const getAllAffiliationQuestions = (): AffiliationQuestion[] => {
    return affiliationQuestions
}

export const formatAffiliationAnswer = (value: boolean): string => {
    return value ? "Yes" : "No"
}

export interface AffiliationWithAnswer {
    question: string
    answer: string
    value: boolean
}

export const getAffiliationsWithAnswers = (affiliations: {
    broker_dealer: boolean
    political_figure: boolean
    public_company_officer: boolean
}): AffiliationWithAnswer[] => {
    const keys: (keyof typeof affiliations)[] = ["broker_dealer", "political_figure", "public_company_officer"]
    
    return keys.map((key, index) => ({
        question: affiliationQuestions[index]?.name || "",
        answer: formatAffiliationAnswer(affiliations[key]),
        value: affiliations[key],
    }))
}
