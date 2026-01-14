import { getCountries, type CountryItem } from "@util/countries"
import { useCallback, useLayoutEffect, useState } from "react"
export type { CountryItem }

export const useGetCountriesOfLibrary = () => {
    const countries = getCountries()
    const [isReady, setIsReady] = useState(false)

    const preloadCacheData = useCallback(() => {
        const preloadImage = (url: string): Promise<void> => {
            return new Promise((resolve) => {
                const img = new Image();
                img.src = url;
                img.onload = () => resolve();
                img.onerror = () => resolve();
            });
        };

        // Precargar todas las banderas en paralelo
        const loadAllFlags = async () => {
            const flagUrls = countries.map(country => country.flag);
            await Promise.all(flagUrls.map(url => preloadImage(url)));
            setIsReady(true);
        };

        loadAllFlags();
    }, [countries])

    useLayoutEffect(() => {
        preloadCacheData()
    }, [preloadCacheData])

    return { countries, isReady }
}