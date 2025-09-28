import { useSearch } from "../../../../features/SearchBar";
import { useEffect, useRef, useState } from "react";
import type { User } from "../../../../entities/user/types/user.types.ts";
import { getUsersList } from "../../../../entities/user/api/getUsersList.ts";

export const useUsersList = () => {
    const { search, setSearch } = useSearch();
    const [results, setResults] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState<string | null>(null);

    // Track the latest request to prevent out-of-order overwrites
    const reqIdRef = useRef(0);

    // Debounced fetch with last-one-wins
    useEffect(() => {
        const myId = ++reqIdRef.current; // bump request id for this search value

        const performSearch = async () => {
            // Only set loading if this is still the latest request
            if (reqIdRef.current === myId) {
                setLoading(true);
                setError(null);
            }

            try {
                const res = await getUsersList({ search });
                if (reqIdRef.current === myId) {
                    setResults(res.items);
                    setTotal(res.total);
                    setLoading(false);
                }
            } catch (err) {
                if (reqIdRef.current === myId) {
                    const errorMessage = err instanceof Error ? err.message : 'Failed to load users';
                    setError(errorMessage);
                    setResults([]);
                    setTotal(0);
                    setLoading(false);
                }
            }
        };

        // For initial load, run immediately
        // For user input, debounce with 400ms delay
        const delay = search === "" ? 0 : 400;
        const t = setTimeout(performSearch, delay);

        return () => clearTimeout(t);
    }, [search]);

    return {
        usersSearch: search,
        setUsersSearch: setSearch,
        results,
        loading,
        total,
        error,
    }
}
