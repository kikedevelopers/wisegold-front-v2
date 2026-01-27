import { useCallback, useLayoutEffect, useRef } from "react";
import { useSearchParams } from "react-router";

interface Props {
    defaultQueryParams?: unknown;
}

export const useQueryParams = (props?: Props) => {
    const { defaultQueryParams } = (props || {});
    const [searchParams, setSearchParams] = useSearchParams();
    const addedDefaultQueryParams = useRef<boolean>(false);

    const initializeDefaultQueryParams = useCallback(() => {
        if (defaultQueryParams) {
            if (((typeof defaultQueryParams === "object") && (Object.keys(defaultQueryParams).length > 0))) {
                for (const [key, value] of Object.entries(defaultQueryParams)) {
                    const exists = searchParams.has(key)
                    if (!exists) {
                        setSearchParams((prev) => {
                            prev.set(key, String(value))
                            return prev
                        })
                    }
                }
                addedDefaultQueryParams.current = true
                return
            }
        }
    }, [defaultQueryParams, searchParams, setSearchParams])

    useLayoutEffect(() => {
        if ((addedDefaultQueryParams.current === false) && defaultQueryParams) {
            initializeDefaultQueryParams()
        }
    }, [defaultQueryParams, initializeDefaultQueryParams])

    return {
        queryParams: searchParams,
        setQueryParams: setSearchParams
    }
}