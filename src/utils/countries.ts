import countries from "i18n-iso-countries";

export interface CountryItem {
    alpha_3: string
    alpha_2: string
    name: string
    flag: string
}

export const getCountries = () => {
    const countryObj = countries.getNames("en", { select: "official" });
    const countryArray = Object.entries(countryObj).map(([key, value]) => ({
        alpha_3: countries.alpha2ToAlpha3(key),
        alpha_2: key,
        name: value,
        flag: `https://flagcdn.com/w320/${key.toLowerCase()}.png`,
    }));
    return countryArray as Array<CountryItem>;
}