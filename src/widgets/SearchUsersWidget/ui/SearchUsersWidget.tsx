import { useUsersList } from "../lib/hooks";
import { SearchBar } from "../../../features/SearchBar";
import { UsersList } from "../../../features/UsersList/ui";

export const SearchUsersWidget = () => {
    const { usersSearch, setUsersSearch, results, loading, total, error } = useUsersList();

    return (
        <>
            <SearchBar value={usersSearch} onChange={setUsersSearch} />
            <UsersList
                loading={loading}
                items={results}
                total={total}
                error={error}
            />
        </>
    )
}
