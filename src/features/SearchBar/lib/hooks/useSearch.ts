import {useEffect, useState} from "react";

export const useSearch = () => {
    const [search, setSearch] = useState("");

    // Read initial ?q= from URL and keep in sync on back/forward
    useEffect(() => {
        const readFromURL = () => {
            const sp = new URLSearchParams(window.location.search);
            const q = sp.get("q") ?? "";
            // avoid extra renders if unchanged
            setSearch(prev => (prev !== q ? q : prev));
        };
        readFromURL();
        window.addEventListener("popstate", readFromURL);
        return () => window.removeEventListener("popstate", readFromURL);
    }, []);

    // Replacing the current entry
    useEffect(() => {
        const sp = new URLSearchParams(window.location.search);
        const currentQ = sp.get("q") ?? "";
        if (currentQ === search) return;

        if (search) sp.set("q", search);
        else sp.delete("q");

        const newUrl =
            window.location.pathname +
            (sp.toString() ? `?${sp.toString()}` : "") +
            (window.location.hash || "");

        window.history.replaceState(null, "", newUrl);
    }, [search]);

    return {
        search,
        setSearch,
    };
}
