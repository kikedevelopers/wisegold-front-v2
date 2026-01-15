import countries from "i18n-iso-countries";
import { City, State } from "country-state-city";
import { getCountryCallingCode, type CountryCode } from 'libphonenumber-js';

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

export const getStates = (country_code?: string) => {
    let states = []
    if (country_code && (country_code?.trim() !== "")) {
        states = State.getStatesOfCountry(country_code)
    } else {
        states = State.getAllStates()
    }
    return states?.map((state) => {
        return {
            name: state.name,
            code: state.isoCode,
            country_code: state.countryCode,
        }
    });
}

export const getCities = (countryCode?: string, stateCode?: string) => {
    const hasValidParams = Boolean(
        countryCode?.trim() &&
        stateCode?.trim()
    )
    const cities = hasValidParams
        ? City.getCitiesOfState(countryCode!, stateCode!)
        : []

    return cities?.map((city) => ({
        name: city.name,
        country_code: city.countryCode,
        state_code: city.stateCode,
    }))
}

export const getCountryCallingCodes = () => {
    const countries = getCountries()
    const countriesCallingCodes = countries.map((country) => {
        const country_code = country.alpha_2

        try {
            const calling_code = getCountryCallingCode(country_code as CountryCode)
            return {
                name: country.name,
                alpha: country.alpha_2,
                flag: country.flag,
                calling_code: calling_code,
            }
        } catch {
            //
        }
    })
        .filter((item) => Boolean(item) === true)
        .sort((a, b) => (a?.name || "").localeCompare(b?.name || ""))

    return countriesCallingCodes
}