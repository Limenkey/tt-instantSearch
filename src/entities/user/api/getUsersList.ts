import type { User, UsersList, UsersListRequestBody } from "../types/user.types.ts";
import { usersDB } from "../../mocks/DBsample.ts";

export const getUsersList = (body: UsersListRequestBody): Promise<UsersList> =>
    new Promise((resolve, reject) => {
        // Random latency between 300ms and 3000ms
        const latency = 300 + Math.floor(Math.random() * (3000 - 300 + 1));

        // Simulate network errors
        const shouldFail = false; //Math.random() < 0.5;

        setTimeout(() => {
            if (shouldFail) {
                const errorMessages = [
                    'Network error: Unable to connect to server',
                    'Server error: Internal server error',
                    'Timeout: Request took too long to complete',
                    'Service unavailable: Please try again later'
                ];
                const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
                reject(new Error(randomError));
                return;
            }

            try {
                const query = (body.search ?? "").trim().toLowerCase();

                const filtered = query
                    ? usersDB.filter((u) => u.fullName.toLowerCase().includes(query))
                    : usersDB;

                const total = filtered.length;

                const items: User[] = filtered
                    .map(({ id, fullName }) => ({ id, name: fullName }));

                resolve({ items, total });
            } catch {
                reject(new Error('Failed to process search results'));
            }
        }, latency);
    });
