export type UserCreateSchema = {
    name: string,
    lastname: string,
    email: string,
    password: string,
    roleId: number,
    avatar?: string
}