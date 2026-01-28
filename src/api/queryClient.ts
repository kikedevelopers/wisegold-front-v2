import { QueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: dayjs.duration(5, 'minutes').asMilliseconds(), // 5 minutes
        },
    }
});

export default queryClient;