export interface User {
    id: string,
    name: string,
};

export interface UsersList {
    items: User[],
    total: number,
}

export interface UsersListRequestBody {
    search: string,
}
