

export type IUser = {
    userName: string,
    role: Roles,
    password: string,
    email: string,
}

export enum Roles {
    Admin = "admin",
    User = "user"
}
