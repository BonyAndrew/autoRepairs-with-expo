import { User } from "../models/User";

export async function login(
    email: string,
    password: string
): Promise<User> {

    return {
        id: "1",
        email,
        firstName: "Admin",
        lastName: "BonyAutoRepairs",
        token: "TOKEN123"
    };

}

export async function register(
    email: string,
    password: string,
    firstName: string,
    lastName: string
): Promise<User>{

    return {
        id:"2",
        email,
        firstName,
        lastName,
        token:"TOKEN456"
    };

}