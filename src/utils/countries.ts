import countries from "i18n-iso-countries";
import { City, State } from "country-state-city";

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

export const getCities = (state_code?: string, country_code?: string) => {
    const filterCity = [
        state_code?.trim() !== "",
        (state_code && state_code?.length > 0),
        country_code?.trim() !== "",
        (country_code && country_code?.length > 0),
    ].every((isSuccess) => (isSuccess === true))
    const cities = filterCity ? City.getCitiesOfState(state_code!, country_code!) : City.getAllCities()

    console.log(filterCity, cities)

    return cities
}