import type { User } from "../../../entities/user/types/user.types.ts";

import "./UsersList.styles.css";

interface UsersListProps {
    loading: boolean;
    items: User[];
    total: number;
    error: string | null;
}
export const UsersList = (props: UsersListProps) => {
    const { loading, items, total, error } = props;

    if (error) {
        return (
            <div className='ErrorContainer'>
                <p className='ErrorMessage'>Opps! Something went wrong.</p>
                <p className='ErrorMessage'>{error}</p>
            </div>
        );
    }

    return (
        <>
            {items.length > 0 && !loading && (<>
                <h4 className='TotalHeader'>Found: {total}</h4>
                <ul className='List'>
                    {items.map((item: User) => (
                        <li key={item.id} className='ListItem'>{item.name}</li>
                    ))}
                </ul>
            </>)}

            {loading && <p>Loading…</p>}
            {!loading && total === 0 && !error && <p>Sorry, we couldn't find anything at the moment</p>}
        </>
    )
}
