import { User } from "@/lib/types";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

async function parseResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
}

export async function fetchUsers(): Promise<User[]> {
    const response = await fetch(`${API_BASE_URL}/users`, {
        cache: "no-store",
    });

    return parseResponse<User[]>(response);
}

export async function fetchUser(id: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        cache: "no-store",
    });

    return parseResponse<User>(response);
}
